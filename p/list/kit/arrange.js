/* 摆放模式：拖动 / 两指缩放旋转 / 托盘加贴纸 / 长按删 / 双击前后层 / 复制位置 （Kiki） */
(()=>{
const NAMES=['cathead','catsit','catpeek','straw','leaves','leaf1','bean','chocsq','paw','mallow','spark','sparks','bow'];
const KEY='mc-kit-arrange-v1';
const content=document.querySelector('.content');
document.querySelectorAll('.kst,.kcatsit,.kpeek').forEach(e=>e.remove());
const W=()=>content.clientWidth;
const DEF=[
 {n:'catsit',x:.80,y:328,w:72,r:0,f:1},
 {n:'catpeek',x:.06,y:560,w:72,r:0,f:1},
 {n:'mallow',x:.02,y:340,w:24,r:-12,f:0},
 {n:'sparks',x:.90,y:700,w:32,r:0,f:0},
 {n:'bean',x:.92,y:420,w:28,r:24,f:0},
];
let items;try{items=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!Array.isArray(items))items=DEF.map(o=>({...o}));
const st=document.createElement('style');st.textContent=`
.kit-it{position:absolute;left:0;top:0;pointer-events:none;user-select:none;-webkit-user-select:none;transform-origin:50% 50%}
.kit-it.back{z-index:0}.kit-it.front{z-index:6}
.arr .kit-it{pointer-events:auto;touch-action:none;outline:2px dashed rgba(63,154,128,.0)}
.arr .kit-it.sel{outline-color:#3f9a80;outline-offset:4px;border-radius:8px}
.kit-bar{position:fixed;z-index:60;left:8px;top:8px;display:flex;gap:8px}
.kit-bar button{font:14px/1 var(--f-title,sans-serif);padding:8px 16px;border-radius:16px;background:#fffdf6;color:#4a3027;box-shadow:0 0 0 2px #4a3027}
.kit-bar button.on{background:#7cc4ad}
.kit-tray{position:fixed;z-index:60;left:0;right:0;bottom:0;display:none;gap:8px;overflow-x:auto;padding:8px 8px calc(8px + env(safe-area-inset-bottom,0px));background:#fffdf6;box-shadow:0 -2px 0 #4a3027}
.arr .kit-tray{display:flex}.arr .pnav,.arr .navfade{display:none}
.kit-tray img{flex:none;height:48px;width:auto;padding:4px;border-radius:8px;background:#f6ead8}
.kit-tip{position:fixed;z-index:61;left:50%;top:56px;transform:translateX(-50%);background:#4a3027;color:#fffdf6;font:13px/1.4 sans-serif;padding:8px 16px;border-radius:16px;opacity:0;transition:opacity .3s;pointer-events:none;white-space:nowrap}
`;document.head.appendChild(st);
const app=document.documentElement;
const tip=document.createElement('div');tip.className='kit-tip';document.body.appendChild(tip);
let tt;const say=s=>{tip.textContent=s;tip.style.opacity=1;clearTimeout(tt);tt=setTimeout(()=>tip.style.opacity=0,1800)};
const save=()=>localStorage.setItem(KEY,JSON.stringify(items));window.__kitSave=save;
function place(el,o){el.style.width=o.w+'px';el.style.transform=`translate(${o.x*W()-o.w/2}px,${o.y-el.offsetHeight/2||o.y}px) rotate(${o.r}deg)`;el.style.opacity=(o.a??1);el.className='kit-it '+(o.f?'front':'back')+(el===sel?' sel':'')}
let sel=null;
function make(o){const el=document.createElement('img');el.src='kit/'+o.n+'.png';el.alt='';el.draggable=false;el._o=o;content.appendChild(el);
 el.onload=()=>place(el,o);place(el,o);bind(el);return el}
function bind(el){const o=el._o;const pts=new Map();let g=null,lp=null,moved=false,lastTap=0;
 el.addEventListener('pointerdown',e=>{if(!app.classList.contains('arr'))return;e.preventDefault();el.setPointerCapture(e.pointerId);pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(sel&&sel!==el){const s=sel;sel=null;place(s,s._o)}sel=el;place(el,o);
  g=snap();moved=false;clearTimeout(lp);
  if(pts.size===1)lp=setTimeout(()=>{if(!moved){items=items.filter(i=>i!==o);el.remove();sel=null;save();say('删掉啦')}},650);
  else clearTimeout(lp)});
 el.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});const c=snap();
  if(Math.hypot(c.cx-g.cx,c.cy-g.cy)>4||pts.size>1){moved=true;clearTimeout(lp)}
  o.x=g.ox+(c.cx-g.cx)/W();o.y=g.oy+(c.cy-g.cy);
  if(pts.size>1&&g.d){o.w=Math.max(16,Math.round(g.ow*c.d/g.d));o.r=Math.round(g.or+(c.a-g.a)*180/Math.PI)}
  place(el,o)});
 const up=e=>{if(!pts.has(e.pointerId))return;pts.delete(e.pointerId);clearTimeout(lp);
  if(!moved&&pts.size===0){const t=Date.now();if(t-lastTap<320){o.f=o.f?0:1;place(el,o);say(o.f?'放到气泡前面':'放到气泡后面')}lastTap=t}
  g=pts.size?snap():null;save()};
 el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
 function snap(){const p=[...pts.values()];const cx=p.reduce((s,q)=>s+q.x,0)/p.length,cy=p.reduce((s,q)=>s+q.y,0)/p.length;
  let d=0,a=0;if(p.length>1){d=Math.hypot(p[1].x-p[0].x,p[1].y-p[0].y);a=Math.atan2(p[1].y-p[0].y,p[1].x-p[0].x)}
  return{cx,cy,d,a,ox:o.x,oy:o.y,ow:o.w,or:o.r}}
}
items.forEach(make);
addEventListener('resize',()=>document.querySelectorAll('.kit-it').forEach(el=>place(el,el._o)));
// 工具条
const bar=document.createElement('div');bar.className='kit-bar';
const bEdit=document.createElement('button');bEdit.textContent='摆放';
const bCopy=document.createElement('button');bCopy.textContent='复制';
const bReset=document.createElement('button');bReset.textContent='重来';
bar.append(bEdit,bCopy,bReset);document.body.appendChild(bar);
bEdit.onclick=()=>{const on=app.classList.toggle('arr');bEdit.classList.toggle('on',on);bEdit.textContent=on?'完成':'摆放';
 if(on){say('拖动·两指缩放旋转·双击换前后·长按删')}else if(sel){const s=sel;sel=null;place(s,s._o)}};
bReset.onclick=()=>{if(!confirm('回到最开始的摆法？'))return;localStorage.removeItem(KEY);location.reload()};
bCopy.onclick=async()=>{const txt='摆放'+JSON.stringify({w:W(),tune:window.__kitTune?window.__kitTune():null,items:items.map(o=>({...o,x:+o.x.toFixed(3),y:Math.round(o.y)}))});
 try{await navigator.clipboard.writeText(txt);say('复制好了，发给 Kiki')}catch(e){const ta=document.createElement('textarea');ta.value=txt;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');say('复制好了，发给 Kiki')}catch(_){prompt('长按全选复制',txt)}ta.remove()}};
// 托盘
const tray=document.createElement('div');tray.className='kit-tray';
NAMES.forEach(n=>{const i=document.createElement('img');i.src='kit/'+n.replace(/$/,'')+'.png';i.alt=n;i.onclick=()=>{
 const sc=document.getElementById('sc');const o={n,x:.5,y:(sc?sc.scrollTop:0)+260,w:n.startsWith('cat')?72:32,r:0,f:1};items.push(o);const el=make(o);
 if(sel){const s=sel;sel=null;place(s,s._o)}sel=el;place(el,o);save();say('加好了，拖到想要的地方')};tray.appendChild(i)});
document.body.appendChild(tray);
})();
