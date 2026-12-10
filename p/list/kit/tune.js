/* 调参数面板：颜色 / 格纹 / 淋酱 / 薄雾 / 描边 / 选中贴纸（Kiki） */
(()=>{
const KEY='mc-kit-tune-v1',root=document.documentElement;
const P=[
 ['颜色'],
 ['stripe-a','竖条纹 深','c','#d7eee5'],['stripe-b','竖条纹 浅','c','#edf8f3'],
 ['his-a','他的气泡 上','c','#fffcf7'],['his-b','他的气泡 下','c','#f2e8da'],
 ['mine-a','我的气泡 上','c','#c8ecdd'],['mine-b','我的气泡 下','c','#92cfb7'],
 ['tod-a','今天大卡 上','c','#fffbf5'],['tod-b','今天大卡 下','c','#f5e9da'],
 ['rib','名牌条','c','#c4e8da'],['ch','标题字','c','#4a3027'],
 ['格纹'],
 ['kp-c','格子颜色','c','#8a5c46'],['kp-op','浓淡','r',16,0,60,'%'],['kp-s','格子大小','r',24,12,48,'px'],
 ['kp-gap','缝宽','r',4,2,12,'px'],['kp-rad','格子圆角','r',4,0,12,'px'],['kp-h','往下铺多长','r',200,0,700,'px'],['kp-fade','渐淡从','r',40,0,100,'%'],['kp-hl','白高光','r',55,0,100,'%'],
 ['淋酱 · 雾 · 线'],
 ['drip','淋酱颜色','c','#5b3a2c'],['drip-h','淋酱长短','r',40,0,96,'px'],
 ['haze','薄雾','r',100,0,200,'%'],['line','描边颜色','c','#4a3027'],['lw','描边粗细','r',2,0,4,'px'],
];
let v={};try{v=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
P.forEach(p=>{if(p.length>1&&v[p[0]]==null)v[p[0]]=p[3]});
const st=document.createElement('style');st.textContent=`
.bub.his{background:radial-gradient(60% 50% at 22% 30%,rgba(255,255,255,.95),rgba(255,255,255,0) 70%),linear-gradient(180deg,var(--his-a),var(--his-b))!important;box-shadow:inset 0 -4px 0 rgba(204,181,151,0.55),inset 0 -10px 14px -6px rgba(204,181,151,0.35),inset 0 3px 0 #fff,0 0 0 var(--lw) var(--line),0 8px 14px -8px rgba(150,104,70,.35)!important}
.bub.mine{background:radial-gradient(50% 45% at 24% 26%,rgba(255,255,255,.8),rgba(255,255,255,0) 70%),linear-gradient(180deg,var(--mine-a),var(--mine-b))!important;box-shadow:inset 0 -4px 0 rgba(140,170,140,.5),inset 0 -10px 14px -6px rgba(196,170,130,.3),inset 0 3px 0 rgba(255,255,255,.9),0 0 0 var(--lw) var(--line),0 8px 14px -8px rgba(150,104,70,.32)!important}
.tod .body{background:radial-gradient(60% 50% at 34% 58%,rgba(255,255,255,.85),rgba(255,255,255,0) 70%),linear-gradient(180deg,var(--tod-a),var(--tod-b))!important}
.kribbon{background:var(--rib)!important;box-shadow:0 0 0 var(--lw) var(--line)!important}
.ttl h1,.day .dh{color:var(--ch)!important}
.kdrip{height:var(--drip-h)!important}.kdrip path{fill:var(--drip);stroke:var(--line);stroke-width:var(--lw)}
.bg .haze{opacity:var(--haze)}
svg.kplaid{display:none}
.kplaid2{position:absolute;left:0;right:0;top:0;z-index:0;pointer-events:none}
.kit-tb{position:fixed;z-index:62;left:0;right:0;bottom:0;max-height:56vh;overflow-y:auto;background:#fffdf6;box-shadow:0 -2px 0 #4a3027;padding:8px 16px calc(16px + env(safe-area-inset-bottom,0px));font:13px/1.4 sans-serif;color:#4a3027;display:none}
html.tun .kit-tb{display:block}html.tun .pnav,html.tun .navfade{display:none}
.kit-tb h4{margin:16px 0 4px;font:14px/1.4 var(--f-title,sans-serif);color:#3f9a80}
.kit-tb label{display:flex;align-items:center;gap:8px;min-height:36px}
.kit-tb label span{flex:0 0 96px}.kit-tb label b{flex:0 0 44px;font-weight:400;text-align:right;color:#8a5c46}
.kit-tb input[type=range]{flex:1;accent-color:#3f9a80}
.kit-tb input[type=color]{flex:1;height:32px;border:0;background:none;padding:0}
.kit-tb .sel{opacity:.4}.kit-tb .sel.on{opacity:1}
`;document.head.appendChild(st);
const pl=document.createElement('div');pl.className='kplaid2';
(document.querySelector('.bg .foam')||document.querySelector('.bg')).after(pl);
function plaid(){const s=+v['kp-s'],g=+v['kp-gap'],r=+v['kp-rad'],h=s*5/6|0,c=v['kp-c'];
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${h}"><rect x="${g/2}" y="${g/2}" width="${s-g}" height="${h-g}" rx="${r}" fill="${c}" fill-opacity="${v['kp-op']/100}"/><path d="M${g/2+3} ${h-g/2-3}V${g/2+3+r/2}Q${g/2+3} ${g/2+3} ${g/2+3+r/2} ${g/2+3}H${s-g/2-4}" fill="none" stroke="#fff" stroke-width="1.2" stroke-opacity="${v['kp-hl']/100}"/></svg>`;
 pl.style.height=v['kp-h']+'px';pl.style.background=`url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
 const m=`linear-gradient(180deg,#000 0,#000 ${v['kp-fade']}%,transparent 100%)`;pl.style.webkitMaskImage=m;pl.style.maskImage=m}
function apply(){P.forEach(p=>{if(p.length<2)return;const k=p[0];let x=v[k];
  if(p[2]==='r'){x=p[6]==='%'?(k==='haze'?x/100:x/100):x+'px'}root.style.setProperty('--'+k,x)});
 const f=document.querySelector('#pc feMorphology');if(f)f.setAttribute('radius',v.lw);plaid();localStorage.setItem(KEY,JSON.stringify(v))}
const tb=document.createElement('div');tb.className='kit-tb';
P.forEach(p=>{if(p.length===1){const h=document.createElement('h4');h.textContent=p[0];tb.appendChild(h);return}
 const [k,l,t,d,mn,mx,u]=p;const lb=document.createElement('label');const i=document.createElement('input');
 const b=document.createElement('b');i.type=t==='c'?'color':'range';if(t==='r'){i.min=mn;i.max=mx;i.step=1}i.value=v[k];
 b.textContent=t==='c'?'':v[k]+u;i.oninput=()=>{v[k]=t==='r'?+i.value:i.value;if(t==='r')b.textContent=i.value+u;apply()};
 lb.innerHTML=`<span>${l}</span>`;lb.append(i,b);tb.appendChild(lb)});
// 选中贴纸
const hs=document.createElement('h4');hs.textContent='选中的贴纸（先在摆放里点一下）';tb.appendChild(hs);
[['w','大小',16,200,'px'],['r','角度',-180,180,'°'],['a','透明度',10,100,'%']].forEach(([k,l,mn,mx,u])=>{
 const lb=document.createElement('label');lb.className='sel';const i=document.createElement('input');i.type='range';i.min=mn;i.max=mx;const b=document.createElement('b');
 lb.innerHTML=`<span>${l}</span>`;lb.append(i,b);tb.appendChild(lb);lb._k=k;lb._i=i;lb._b=b;lb._u=u;
 i.oninput=()=>{const el=document.querySelector('.kit-it.sel');if(!el)return;const o=el._o;o[k]=k==='a'?i.value/100:+i.value;b.textContent=i.value+u;
  el.style.width=o.w+'px';el.style.opacity=o.a??1;el.style.transform=el.style.transform.replace(/rotate\([^)]*\)/,`rotate(${o.r}deg)`);
  if(k==='w'){const W=document.querySelector('.content').clientWidth;el.style.transform=`translate(${o.x*W-o.w/2}px,${o.y-el.offsetHeight/2}px) rotate(${o.r}deg)`}
  window.__kitSave&&window.__kitSave()}});
function syncSel(){const el=document.querySelector('.kit-it.sel');tb.querySelectorAll('label.sel').forEach(lb=>{lb.classList.toggle('on',!!el);if(el){const o=el._o;const val=lb._k==='a'?Math.round((o.a??1)*100):o[lb._k];lb._i.value=val;lb._b.textContent=val+lb._u}})}
const rs=document.createElement('label');rs.innerHTML='<span></span>';const rb=document.createElement('button');rb.textContent='颜色参数回默认';
rb.style.cssText='flex:1;padding:8px;border-radius:16px;background:#f6ead8;color:#4a3027;box-shadow:0 0 0 2px #4a3027';
rb.onclick=()=>{P.forEach(p=>{if(p.length>1)v[p[0]]=p[3]});localStorage.removeItem(KEY);location.reload()};rs.appendChild(rb);tb.appendChild(rs);
document.body.appendChild(tb);
const bar=document.querySelector('.kit-bar');const bt=document.createElement('button');bt.textContent='调参数';
bt.onclick=()=>{const on=root.classList.toggle('tun');bt.classList.toggle('on',on);bt.textContent=on?'收起':'调参数';syncSel()};
bar&&bar.insertBefore(bt,bar.children[1]);
document.addEventListener('pointerup',()=>setTimeout(syncSel,0));
window.__kitTune=()=>v;
apply();
})();
