if(typeof window.LOC!=="function"){window.LANG=window.LANG||"id";window.LOC=function(){return window.LANG==="en"?"en-US":"id-ID"}}
const $=s=>document.querySelector(s),app=$('#app');
function h(t,c,x){const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
const COLORS=['#00a884','#1f7aec','#8e44ad','#e67e22','#d63031','#16a085','#e84393','#636e72'];
let db,uid,me=null,users={},msgs=[],ready=false,screen='',tab='chats',filter='all',q='',openChat=null,reads={},tm;
try{reads=JSON.parse(localStorage.getItem('rc_reads')||'{}')}catch(e){}
let hid={},arch=[],showArch=false,lpAt=0,tdown=false,sel=null,stars={};
try{stars=JSON.parse(localStorage.getItem('rc_star')||'{}')}catch(e){}
try{hid=JSON.parse(localStorage.getItem('rc_hid')||'{}')}catch(e){}
try{arch=JSON.parse(localStorage.getItem('rc_arch')||'[]')}catch(e){}
function saveReads(){try{localStorage.setItem('rc_reads',JSON.stringify(reads))}catch(e){}}
const P={smile:'<circle cx="12" cy="12" r="9"/><path d="M8.4 14.1c.9 1.3 2.1 1.9 3.6 1.9s2.7-.6 3.6-1.9"/><path d="M9 9.6h.01M15 9.6h.01" stroke-width="2.6"/>',chat:'<path d="M20.5 11.5a8.5 8.5 0 0 1-12.3 7.6L3.5 20.5l1.4-4.4A8.5 8.5 0 1 1 20.5 11.5Z"/>',users:'<circle cx="9" cy="8" r="3.2"/><path d="M3 19.5c.6-3.2 3-5 6-5s5.4 1.8 6 5"/><circle cx="17" cy="9" r="2.4"/><path d="M17 14.2c2.2.2 3.6 1.7 4 4"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4.5 20c.8-4 3.8-6 7.5-6s6.7 2 7.5 6"/>',plus:'<path d="M12 5v14M5 12h14"/>',more:'<circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/>',back:'<path d="M15 5l-7 7 7 7"/>',phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/>',mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',play:'<path d="M8 5v14l11-7Z"/>',pause:'<path d="M8 5v14M16 5v14"/>',fs:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',exitfs:'<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8"/>',userplus:'<circle cx="9" cy="8" r="3.5"/><path d="M3 19c.7-3.3 3-5 6-5s5.3 1.7 6 5M18 8v6M15 11h6"/>',image:'<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-8 8"/>',file:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z"/><path d="M14 3v5h5"/>',video:'<rect x="3" y="6" width="12" height="12" rx="3"/><path d="M15 10l6-3v10l-6-3"/>',flip:'<path d="M4 12a8 8 0 0 1 14-5l2 2M20 12a8 8 0 0 1-14 5l-2-2M18 4v5h-5M6 20v-5h5"/>',edit:'<path d="M4 20h4L19 9l-4-4L4 16v4Z"/>',camera:'<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13" r="3.5"/>',status:'<circle cx="12" cy="12" r="9" stroke-dasharray="4 3"/><circle cx="12" cy="12" r="4.5"/><path d="M12 9.5v5M9.5 12h5"/>',reply:'<path d="M9 7 4 12l5 5"/><path d="M4 12h9a7 7 0 0 1 7 7v1"/>',fwd:'<path d="m15 7 5 5-5 5"/><path d="M20 12h-9a7 7 0 0 0-7 7v1"/>',star:'<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9 6.8 19.7l1-5.9L3.5 9.7l5.9-.8L12 3.5Z"/>',copy:'<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',archive:'<rect x="3" y="4" width="18" height="5" rx="1.5"/><path d="M5 9v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9M10 13h4"/>',trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',down:'<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',clip:'<path d="M21 11.5l-8.6 8.6a5.5 5.5 0 0 1-7.8-7.8l9-9a3.7 3.7 0 0 1 5.2 5.2l-9 9a1.8 1.8 0 0 1-2.6-2.6l8.4-8.4"/>',send:'<path d="M21 3 3 10.5l7 2.5 2.5 7L21 3ZM10 13 21 3"/>',once:'<circle cx="12" cy="12" r="9" stroke-dasharray="3.2 3"/><path d="M10.2 9.8 12.6 8v8"/>'};
Object.assign(P,{
search:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
pin:'<path d="M9 4h6l-1 6 3 3H7l3-3-1-6Z"/><path d="M12 13v7"/>',
block:'<circle cx="12" cy="12" r="8.5"/><path d="M6 6l12 12"/>',
loc:'<path d="M12 21s6.5-5.6 6.5-11a6.5 6.5 0 0 0-13 0c0 5.4 6.5 11 6.5 11Z"/><circle cx="12" cy="10" r="2.4"/>',
poll:'<path d="M5 20V10M12 20V4M19 20v-7"/>',
timer:'<circle cx="12" cy="13" r="7.5"/><path d="M12 9v4l2.5 2M9.5 3h5"/>',
contact:'<rect x="4" y="5" width="16" height="14" rx="2.5"/><circle cx="10" cy="11" r="2"/><path d="M6.8 16c.5-1.6 1.7-2.4 3.2-2.4s2.7.8 3.2 2.4M15 10h3M15 13h2"/>'
});
Object.assign(P,{
flag:'<path d="M5 21V4"/><path d="M5 4h11l-1.8 4L16 12H5"/>',
clean:'<path d="M4 20h16"/><path d="M14.5 4l5.5 5.5-8 8H6.5v-5.5Z"/>',
shortcut:'<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M12 8v6M9.5 11.5 12 14l2.5-2.5"/>',
shop:'<path d="M4 9.5 5.6 4.5h12.8L20 9.5"/><path d="M4 9.5a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0"/><path d="M5.5 12.5V20h13v-7.5"/><path d="M10 20v-4.5h4V20"/>',
sticker:'<path d="M5 4h10l4 4v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"/><path d="M15 4v4h4"/><circle cx="9" cy="12" r="1"/><circle cx="14" cy="12" r="1"/><path d="M8.5 16c1.8 1.4 4.2 1.4 6 0"/>'
});
function ico(k){const s=h('span','i');s.innerHTML='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+P[k]+'</svg>';return s}
function ib(k,c){const b=h('button','ic'+(c?' '+c:''));b.append(ico(k));return b}
function logo(){const d=h('div','logo');d.innerHTML='<svg viewBox="0 0 96 96" width="92" height="92"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5cf2a0"/><stop offset="1" stop-color="#0ea5a0"/></linearGradient></defs><path d="M48 8C72 8 88 26 88 46S72 84 48 84c-5 0-9-.8-13-2.2L14 88l6-18C13 63 8 55 8 46 8 26 24 8 48 8Z" fill="url(#lg)"/><g fill="#fff"><circle cx="32" cy="46" r="5"><animate attributeName="r" values="5;7;5" dur="1.6s" repeatCount="indefinite"/></circle><circle cx="48" cy="46" r="5"><animate attributeName="r" values="5;7;5" dur="1.6s" begin=".25s" repeatCount="indefinite"/></circle><circle cx="64" cy="46" r="5"><animate attributeName="r" values="5;7;5" dur="1.6s" begin=".5s" repeatCount="indefinite"/></circle></g></svg>';return d}
if(matchMedia('(prefers-reduced-motion:reduce)').matches)document.querySelectorAll('#bgx animate').forEach(a=>a.remove());
function say(t){app.textContent='';app.append(h('div','empty',t))}
function tf(ts){const d=new Date(ts),n=new Date();return d.toDateString()===n.toDateString()?d.toLocaleTimeString(LOC(),{hour:'2-digit',minute:'2-digit'}).replace(':','.'):d.toLocaleDateString(LOC(),{day:'numeric',month:'short'})}
function safePhoto(p){return typeof p==='string'&&p.length<80000&&/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(p)}
function avatar(u){const a=h('div','av');{const fr=u&&FRAMES[u.frame];if(fr&&hasOwn(u,u.frame))a.classList.add(fr.cls)}a.style.background=u.color||COLORS[0];if(safePhoto(u.photo)){a.classList.add('ph');const i=h('img');i.src=u.photo;i.alt='';a.append(i)}else a.textContent=(u.name||'?')[0].toUpperCase();const f=u.frame&&FRAMES[u.frame];if(f&&f.obj&&hasOwn(u,u.frame)){const o=h('span','fro');o.innerHTML=f.obj;a.append(o)}return a}
function safeCover(p){return typeof p==='string'&&p.length<110000&&/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(p)}
function coverPhoto(file){return new Promise((ok,no)=>{const im=new Image(),u=URL.createObjectURL(file);im.onload=()=>{const W=720,H=640,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),k=Math.max(W/im.width,H/im.height),w=im.width*k,hh=im.height*k;x.drawImage(im,(W-w)/2,(H-hh)/2,w,hh);URL.revokeObjectURL(u);let q=.72,d=c.toDataURL('image/jpeg',q);while(d.length>100000&&q>.3){q-=.08;d=c.toDataURL('image/jpeg',q)}d.length>100000?no(new Error('Foto terlalu rumit, pilih foto lain')):ok(d)};im.onerror=()=>no(new Error('Foto tidak bisa dibaca'));im.src=u})}
function squarePhoto(file,size,q){return new Promise((ok,no)=>{const im=new Image(),u=URL.createObjectURL(file);im.onload=()=>{const m=Math.min(im.width,im.height),c=document.createElement('canvas');c.width=c.height=size;c.getContext('2d').drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,size,size);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',q))};im.onerror=()=>no(new Error('Foto tidak bisa dibaca'));im.src=u})}
let genCfg={};
function chatInfo(id){if(id==='general')return{id,name:genCfg.name||'Grup Umum',color:'#128c7e',group:true,photo:genCfg.photo,about:'Semua pengguna ada di sini'};if(id.startsWith('g:')){const g=myG[id.slice(2)]||{};return{id,name:g.name||'Grup',color:g.color||COLORS[0],group:true,photo:g.photo,about:g.members?g.members.length+' anggota':''}}const o=id.split('|').find(x=>x!==uid);const u=users[o]||{name:'Pengguna',color:COLORS[7]};return{...u,id,other:o}}
function hasOwn(u,id){return !!(u&&Array.isArray(u.own)&&u.own.includes(id))}
function applyFx(el,u){const f=u&&NFX[u.nameFx];if(f&&hasOwn(u,u.nameFx))el.classList.add(f.cls)}
const GI=['<path d="M4 5h16v11H10l-5 4v-4H4z"/>', '<path d="M3 4h12v9H8l-4 3v-3H3zM17 9h4v9h-1v3l-4-3h-6v-3h7z"/>', '<path d="M2 8h20v2h-1c0 7-8 7-8 1h-2c0 6-8 6-8-1H2z"/>', '<path d="M12 2l3 6.500 7 .800-5 4.800 1.400 7L12 17.500 5.600 21 7 14 2 9.300l7-.800z"/>', '<path d="M13 2c1 5 7 7 7 13a8 7.500 0 01-16 0c0-4 2-6 4-8 0 3 1 4 2 4 2-2 3-5 3-9z"/>', '<path d="M7 3h10v2h4c0 5-2 7-5 7-1 2-2 2-3 3v3h3v3H8v-3h3v-3c-1-1-2-1-3-3-3 0-5-2-5-7h4zM5 7c0 2 1 3 2 3V7zm12 0v3c1 0 2-1 2-3z"/>', '<path d="M3 7l5 4 4-7 4 7 5-4-2 11H5zM5 19h14v2H5z"/>'];
function gIco(id){return '<svg class="gic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">'+GI[+id.slice(2)-1]+'</svg>'}
function gelarTag(id){const t=h('span','ttlp '+id);t.innerHTML=gIco(id);t.append(GELAR[id].n);return t}
function titleTag(u){if(u&&!(u.title&&hasOwn(u,'ttl'))&&GELAR[u.gelar]&&hasOwn(u,u.gelar))return gelarTag(u.gelar);if(!u||typeof u.title!=='string'||!u.title.trim()||!hasOwn(u,'ttl'))return null;const t=h('span','ttlp',u.title.trim().slice(0,20));return t}
function vipOn(u){return !!(u&&u.vipUntil>Date.now())}
function badgeOf(u){return u&&u.role==='owner'?'owner':(u&&(u.vip||vipOn(u))?'vip':'')}
const SEALP="M12.0 0.6L12.4 0.7L12.7 0.9L13.1 1.3L13.3 1.8L13.6 2.0L14.0 2.2L14.3 2.2L14.7 2.0L15.1 1.7L15.6 1.5L16.0 1.4L16.4 1.5L16.7 1.7L16.9 2.0L17.1 2.5L17.2 3.1L17.3 3.4L17.6 3.7L17.9 3.8L18.3 3.8L18.8 3.7L19.3 3.6L19.7 3.7L20.1 3.9L20.3 4.3L20.4 4.7L20.3 5.2L20.2 5.7L20.2 6.1L20.3 6.4L20.6 6.7L20.9 6.8L21.5 6.9L22.0 7.1L22.3 7.3L22.5 7.6L22.6 8.0L22.5 8.4L22.3 8.9L22.0 9.3L21.8 9.7L21.8 10.0L22.0 10.4L22.2 10.7L22.7 10.9L23.1 11.3L23.3 11.6L23.4 12.0L23.3 12.4L23.1 12.7L22.7 13.1L22.2 13.3L22.0 13.6L21.8 14.0L21.8 14.3L22.0 14.7L22.3 15.1L22.5 15.6L22.6 16.0L22.5 16.4L22.3 16.7L22.0 16.9L21.5 17.1L20.9 17.2L20.6 17.3L20.3 17.6L20.2 17.9L20.2 18.3L20.3 18.8L20.4 19.3L20.3 19.7L20.1 20.1L19.7 20.3L19.3 20.4L18.8 20.3L18.3 20.2L17.9 20.2L17.6 20.3L17.3 20.6L17.2 20.9L17.1 21.5L16.9 22.0L16.7 22.3L16.4 22.5L16.0 22.6L15.6 22.5L15.1 22.3L14.7 22.0L14.3 21.8L14.0 21.8L13.6 22.0L13.3 22.2L13.1 22.7L12.7 23.1L12.4 23.3L12.0 23.4L11.6 23.3L11.3 23.1L10.9 22.7L10.7 22.2L10.4 22.0L10.0 21.8L9.7 21.8L9.3 22.0L8.9 22.3L8.4 22.5L8.0 22.6L7.6 22.5L7.3 22.3L7.1 22.0L6.9 21.5L6.8 20.9L6.7 20.6L6.4 20.3L6.1 20.2L5.7 20.2L5.2 20.3L4.7 20.4L4.3 20.3L3.9 20.1L3.7 19.7L3.6 19.3L3.7 18.8L3.8 18.3L3.8 17.9L3.7 17.6L3.4 17.3L3.1 17.2L2.5 17.1L2.0 16.9L1.7 16.7L1.5 16.4L1.4 16.0L1.5 15.6L1.7 15.1L2.0 14.7L2.2 14.3L2.2 14.0L2.0 13.6L1.8 13.3L1.3 13.1L0.9 12.7L0.7 12.4L0.6 12.0L0.7 11.6L0.9 11.3L1.3 10.9L1.8 10.7L2.0 10.4L2.2 10.0L2.2 9.7L2.0 9.3L1.7 8.9L1.5 8.4L1.4 8.0L1.5 7.6L1.7 7.3L2.0 7.1L2.5 6.9L3.1 6.8L3.4 6.7L3.7 6.4L3.8 6.1L3.8 5.7L3.7 5.2L3.6 4.7L3.7 4.3L3.9 3.9L4.3 3.7L4.7 3.6L5.2 3.7L5.7 3.8L6.1 3.8L6.4 3.7L6.7 3.4L6.8 3.1L6.9 2.5L7.1 2.0L7.3 1.7L7.6 1.5L8.0 1.4L8.4 1.5L8.9 1.7L9.3 2.0L9.7 2.2L10.0 2.2L10.4 2.0L10.7 1.8L10.9 1.3L11.3 0.9L11.6 0.7Z";let SG=0;
function sealSvg(k,sz){
  const id='sg'+(++SG),c=k==='owner'?['#c58bff','#7a2cf0']:['#3aa7ff','#0a62ff'];
  return '<svg viewBox="0 0 24 24" width="'+sz+'" height="'+sz+'" aria-hidden="true"><defs><path id="'+id+'p" d="'+SEALP+'"/><linearGradient id="'+id+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+c[0]+'"/><stop offset="1" stop-color="'+c[1]+'"/></linearGradient><linearGradient id="'+id+'s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><clipPath id="'+id+'c"><use href="#'+id+'p"/></clipPath></defs><use href="#'+id+'p" fill="url(#'+id+')"/><path d="M5.6 12.1L10 16.5L18.4 7.6" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><g clip-path="url(#'+id+'c)"><g><animateTransform attributeName="transform" type="translate" values="0 -26;0 26;0 26" keyTimes="0;.5;1" dur="3.2s" repeatCount="indefinite"/><rect x="-12" y="9" width="48" height="6" fill="url(#'+id+'s)" transform="rotate(-24 12 12)"/></g></g></svg>';
}
function badgeText(k){return k==='owner'?'Verified':'VIP'}
function badgeHtml(k){return sealSvg(k==='owner'?'owner':'vip',22)+'<span>'+badgeText(k)+'</span>'}
function setVipb(el,k){el.className='vipb vb'+(k==='owner'?' ow2':'');el.innerHTML=badgeHtml(k)}
const isAdm=u=>!!(u&&u.role==='admin'&&(!u.adminUntil||u.adminUntil>Date.now()));
/* Admin Pro: hanya pengumuman + mengajukan kick (diputuskan Owner). Aturan yang sama ada di firestore.rules. */
const isPro=u=>!!(u&&u.role==='adminpro'&&(!u.adminUntil||u.adminUntil>Date.now()));
const isStaff=u=>isAdm(u)||isPro(u);
function vipTag(u){
  if(isPro(u)){const a=h('span','vipm','Admin Pro');a.style.cssText='margin-left:5px;display:inline-block;vertical-align:middle;flex:none;padding:1px 6px;border-radius:6px;background:#7c3aed;color:#fff;font-size:10px;font-weight:800;line-height:1.5';a.title='Admin Pro';return a}
  if(isAdm(u)){const a=h('span','vipm');a.innerHTML='<svg viewBox="0 0 24 24" width="1.15em" height="1.15em" aria-hidden="true"><path fill="#2481ff" d="M12 1 3 4.5V11c0 5.6 3.8 10.3 9 12 5.2-1.7 9-6.4 9-12V4.5Z"/><path fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M9 17V7h3.5a2.8 2.8 0 0 1 0 5.6H9m3.3 0L15.5 17"/></svg><span style="margin-left:3px;padding:1px 6px;border-radius:6px;background:#2481ff;color:#fff;font-size:10px;font-weight:800;line-height:1.5">Admin</span>';a.style.cssText='margin-left:5px;display:inline-flex;align-items:center;vertical-align:middle;flex:none';a.title='Admin';a.setAttribute('aria-label','Admin');return a}
  const k=badgeOf(u),b=h('span','vipm');
  b.innerHTML=sealSvg(k,'1.15em');
  b.style.cssText='margin-left:5px;display:inline-flex;align-items:center;vertical-align:middle;flex:none;font-size:inherit;filter:drop-shadow(0 1px 4px '+(k==='owner'?'rgba(122,44,240,.5)':'rgba(10,98,255,.5)')+')';
  b.title=k==='owner'?'Verified':'VIP';b.setAttribute('aria-label',b.title);return b;
}
function nameEl(u,cls,noTitle){const e=h('div',cls||'nm',u.name);applyFx(e,u);if(badgeOf(u)||isStaff(u))e.append(vipTag(u));if(!noTitle){const t=titleTag(u);if(t)e.append(t)}return e}
async function sha256(t){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return Array.from(new Uint8Array(b)).map(x=>x.toString(16).padStart(2,'0')).join('')}
function typSend(on){
  if(lite||!db||!openChat)return;
  const now=Date.now();
  if(on){if(now-lastTypW<3000)return;lastTypW=now}else{if(!lastTypW)return;lastTypW=0}
  db.doc('typing/'+uid).set({chat:openChat,typing:on,n:now}).catch(typErr);
}
function typStop(){
  clearTimeout(typTimer);clearTimeout(typOff);
  if(lastTypW&&db&&uid){db.doc('typing/'+uid).set({chat:typChat||'',typing:false,n:Date.now()}).catch(()=>{});lastTypW=0}
  if(typUnsub){typUnsub();typUnsub=null}typChat=null;typSeen={};
}
function typListen(){
  if(typUnsub&&typChat===openChat)return;
  typStop();if(!openChat||!db||lite)return;
  typChat=openChat;
  typUnsub=db.collection('typing').where('chat','==',openChat).onSnapshot(sn=>{
    sn.docChanges().forEach(c=>{
      const d=c.doc.data(),id=c.doc.id;if(id===uid)return;
      if(c.type==='removed'||!d.typing||Date.now()-(d.n||0)>10000)delete typSeen[id];else typSeen[id]=Date.now();
    });
    typPaint();
  },typErr);
}
function typPaint(){
  const el=$('#typ');if(!el)return;
  const now=Date.now(),ids=Object.keys(typSeen).filter(i=>now-typSeen[i]<5000);
  if(!ids.length){el.hidden=true;el.dataset.k='';return}
  const info=chatInfo(openChat),names=ids.map(i=>(users[i]||{}).name||'Pengguna'),k=info.group?names.join('|'):'dm';
  if(el.dataset.k!==k||el.hidden){
    el.textContent='';
    if(info.group)el.append(h('span','typn',names.length>2?names[0]+' dan '+(names.length-1)+' lainnya':names.join(' dan ')));
    const b=h('span','typb');for(let i=0;i<3;i++)b.append(h('i'));el.append(b);
    el.dataset.k=k;el.hidden=false;
  }
  clearTimeout(typTimer);typTimer=setTimeout(typPaint,1000);
}

function visMsg(m){if(hid[m.id])return false;if(me&&me.kicked&&m.chat==='general')return false;if(S.autoClean&&m.ts&&Date.now()-m.ts>(S.autoMs||604800000))return false;if(m.exp&&m.exp<Date.now())return false;if(blocked.length&&m.from!==uid&&blocked.includes(m.from)&&isDm(m.chat))return false;return true}
function refilter(){msgs=rawMsgs.filter(visMsg)}
function blockedChat(c){const i=chatInfo(c);return !!(i.other&&blocked.includes(i.other))}
function savePins(next){pins=next;fillBody();return db.doc('contacts/'+uid).set({list:Array.from(new Set(myC)),pins},{merge:true}).catch(()=>toast('Gagal menyimpan sematan'))}
function saveBlocked(next){blocked=next;refilter();render();syncBlk();return db.doc('contacts/'+uid).set({list:Array.from(new Set(myC)),blocked},{merge:true}).catch(()=>toast('Gagal menyimpan blokir'))}
/* ===== Online dan terakhir dilihat ===== */
function seenTxt(ts){const d=new Date(ts),n=new Date(),y=new Date(n.getTime()-864e5),t=d.toLocaleTimeString(LOC(),{hour:'2-digit',minute:'2-digit'}).replace(':','.');return d.toDateString()===n.toDateString()?'hari ini pukul '+t:d.toDateString()===y.toDateString()?'kemarin pukul '+t:d.toLocaleDateString(LOC(),{day:'numeric',month:'short'})+' pukul '+t}
function presence(u){if(!u||u.hideSeen||!u.seen)return '';return u.on!==false&&Date.now()-u.seen<150000?'online':'terakhir dilihat '+seenTxt(u.seen)}
function setSub(el,info){const p=info.other?presence(users[info.other]):'';el.textContent=p||info.about||'';el.classList.toggle('onl',p==='online')}
function pingSeen(force,off){
  if(lite||!db||!uid||!me||me.hideSeen)return;
  const vis=document.visibilityState==='visible';
  if(!vis&&!off)return;
  const n=Date.now();if(!off&&n-lastSeenW<(force?5000:55000))return;
  lastSeenW=n;
  db.doc('users/'+uid).update({seen:n,on:!off&&vis}).catch(()=>{});
}
function baseKey(u){const c=Object.assign({},u);delete c.seen;delete c.on;return JSON.stringify(c)}
function sameBase(a,b){const ka=Object.keys(a),kb=Object.keys(b);if(ka.length!==kb.length)return false;return ka.every(k=>b[k]&&baseKey(a[k])===baseKey(b[k]))}
function startTick(){setInterval(()=>{if(!ready)return;const n=rawMsgs.filter(visMsg);if(n.length!==msgs.length){msgs=n;render()}if(openChat){const sb=$('#chsub');if(sb)setSub(sb,chatInfo(openChat))}pingSeen()},30000)}
document.addEventListener('visibilitychange',()=>{pingSeen(true,document.visibilityState!=='visible');if(document.visibilityState==='visible')markRead()});
window.addEventListener('pagehide',()=>pingSeen(true,true));
/* ===== Info chat bersama: pesan tersemat dan pesan sementara ===== */
function ttlName(t){return t>=604800000?'7 hari':t>=86400000?'24 jam':Math.round(t/3600000)+' jam'}
/* ===== Centang pesan: abu = terkirim, ungu = dibaca, satu = diblokir ===== */
let rdAt=0,lastBlk='';
function tickState(info,ts){
  if(!info||info.group||!info.other)return'd';
  const o=users[info.other];
  if(o&&Array.isArray(o.blk)&&o.blk.includes(uid))return's';
  const rd=cx&&cx.rd&&cx.rd[info.other];
  return rd&&rd>=ts?'r':'d';
}
function tickPaint(tk,info){
  const st=tickState(info,+tk.dataset.ts);
  tk.textContent=st==='s'?' ✓':' ✓✓';tk.className='tk'+(st==='r'?' rd':'');
  tk.style.color=st==='r'?'#c77dff':'';tk.style.fontWeight=st==='r'?'700':'';tk.style.opacity=st==='r'?'1':'';
}
function paintTicks(){const ms=$('#ms');if(!ms||!openChat)return;const info=chatInfo(openChat);ms.querySelectorAll('.tk').forEach(t=>tickPaint(t,info))}
function markRead(){
  if(!openChat||!db||!uid||document.visibilityState!=='visible'||(me&&me.hideSeen))return;
  const info=chatInfo(openChat);if(info.group||!info.other||blocked.includes(info.other))return;
  let last=0;msgs.forEach(m=>{if(m.chat===openChat&&m.from!==uid&&(m.ts||0)>last)last=m.ts});
  if(!last||(cx&&cx.rd&&cx.rd[uid]>=last))return;
  const now=Date.now();if(now-rdAt<1500)return;rdAt=now;
  db.doc('chatx/'+openChat).set({rd:{[uid]:now}},{merge:true}).catch(()=>{});
}
function syncBlk(){
  if(!me||!db||!uid)return;
  const mine=JSON.stringify(blocked.slice().sort()),pub=JSON.stringify((Array.isArray(me.blk)?me.blk:[]).slice().sort());
  if(mine===pub||mine===lastBlk)return;lastBlk=mine;
  db.doc('users/'+uid).set({blk:blocked},{merge:true}).catch(()=>{lastBlk=''});
}
function cxListen(){
  if(cxUn&&cxChat===openChat)return;
  cxStop();if(!openChat||!db)return;
  cxChat=openChat;cx={};
  cxUn=db.doc('chatx/'+openChat).onSnapshot(sn=>{cx=sn.exists?sn.data():{};paintPin();paintTicks();markRead()},()=>{});
}
function cxStop(){if(cxUn){cxUn();cxUn=null}cxChat=null;cx={}}
function paintPin(){
  const el=$('#pinb');if(!el)return;
  el.textContent='';let any=false;
  if(cx.pin&&cx.pin.text){any=true;const r=h('div','pinr');r.append(h('span',null,'📌'),h('span','pt',cx.pin.text));
    r.onclick=()=>{const t=document.querySelector('#ms [data-id="'+String(cx.pin.id).replace(/"/g,'')+'"]');if(t){t.scrollIntoView({block:'center',behavior:'smooth'});t.classList.add('flash');setTimeout(()=>t.classList.remove('flash'),1500)}else toast('Pesan tidak ada di riwayat yang dimuat')};el.append(r)}
  if(cx.ttl>0){any=true;el.append(h('div','ttlr','⏳ Pesan sementara aktif: '+ttlName(cx.ttl)))}
  el.hidden=!any;
}
function pinMsg(m,un){
  const f=firebase.firestore.FieldValue;
  db.doc('chatx/'+openChat).set(un?{pin:f.delete()}:{pin:{id:m.id,text:String(pv(m)).slice(0,100),by:uid}},{merge:true}).then(()=>toast(un?'Sematan pesan dilepas':'Pesan disematkan')).catch(e=>toast('Gagal: '+(e.code||'error')));
}
function ttlMenu(an){
  const f=firebase.firestore.FieldValue,cur=(cx&&cx.ttl)||0,set=t=>db.doc('chatx/'+openChat).set({ttl:t?t:f.delete()},{merge:true}).then(()=>toast(t?'Pesan sementara aktif':'Pesan sementara dimatikan')).catch(e=>toast('Gagal: '+(e.code||'error')));
  const mk=(t,label)=>T(label)+(cur===t?' ✓':'');
  floatMenu([['timer',mk(86400000,'24 jam'),()=>set(86400000)],['timer',mk(604800000,'7 hari'),()=>set(604800000)],['close',mk(0,'Nonaktif'),()=>set(0)]],an,'Pesan sementara');
}
function chatMenu(an){
  const info=chatInfo(openChat);
  const it=[['search','Cari di chat',toggleChatSearch],['star','Pesan berbintang',starList],['timer','Pesan sementara',()=>ttlMenu(an)],['down','Ekspor chat',exportChat],['clean','Bersihkan chat',clearChat]];
  if(cx&&cx.pin)it.push(['pin','Lepas sematan pesan',()=>pinMsg({id:cx.pin.id},true)]);
  it.push(['flag','Laporkan',()=>reportChat(info),true]);
  floatMenu(it,an,info.name);
}
const T=s=>window.tr?window.tr(s):s;
function clearChat(){
  const id=openChat,b=h('div'),t=h('h2',null,'Bersihkan chat?'),d=h('div','tm','Hapus semua pesan di obrolan ini dari perangkatmu? Pesan di perangkat orang lain tidak terhapus.');
  t.style.margin='4px 16px 0';d.style.cssText='margin:6px 16px 10px;font-size:13px';b.append(t,d);
  actionSheet([['clean','Bersihkan chat',()=>{
    rawMsgs.forEach(m=>{if(m.chat===id)hid[m.id]=1});
    try{localStorage.setItem('rc_hid',JSON.stringify(hid))}catch(e){}
    refilter();render();toast('Chat dibersihkan');
  },true],['close','Batal',()=>{}]],b);
}
function reportChat(info){
  const en=window.LANG==='en',kind=info.group?(en?'group':'grup'):(en?'chat':'obrolan');
  const txt=(en?'RafChat report':'Laporan RafChat')+'\n'+(en?'Type: ':'Jenis: ')+kind+'\n'+(en?'Name: ':'Nama: ')+info.name+'\nID: '+info.id+'\n'+(en?'Reporter: ':'Pelapor: ')+((me&&me.name)||'')+' ('+uid+')\n\n'+(en?'Reason: ':'Alasan: ');
  const a=document.createElement('a');a.href='https://wa.me/6283891486330?text='+encodeURIComponent(txt);a.target='_blank';a.rel='noopener noreferrer';document.body.append(a);a.click();a.remove();
}
function toggleChatSearch(){
  let bar=$('#csb');
  if(bar){bar.remove();chatQ='';fillMsgs(true);return}
  bar=h('div','csb');bar.id='csb';const i=h('input'),x=h('button','rpx');i.placeholder='Cari di chat';i.autocomplete='off';
  x.append(ico('close'));x.onclick=toggleChatSearch;
  i.oninput=()=>{chatQ=i.value.trim().toLowerCase();fillMsgs(true)};
  bar.append(i,x);const ms=$('#ms');if(!ms)return;ms.parentNode.insertBefore(bar,ms);i.focus();
}
/* ===== Edit dan hapus pesan ===== */
function startEdit(m){
  editing=m;replyTo=null;
  const e=$('#rpb'),i=$('#msgin');if(!e||!i)return;
  const x=h('button','rpx'),box=h('div','rpm');x.append(ico('close'));
  x.onclick=()=>{editing=null;e.hidden=true;e.textContent='';i.value='';i.dispatchEvent(new Event('rsync'))};
  box.append(h('div','qn','Edit pesan'),h('div','qx',String(m.text).slice(0,100)));
  e.textContent='';e.append(box,x);e.hidden=false;i.value=m.text;i.dispatchEvent(new Event('rsync'));i.focus();
}
function delLocal(m){hid[m.id]=1;try{localStorage.setItem('rc_hid',JSON.stringify(hid))}catch(e){}msgs=msgs.filter(x=>x.id!==m.id);render();toast('Pesan dihapus dari perangkatmu')}
async function delAll(m){
  const f=firebase.firestore.FieldValue,u={del:true,text:''};
  ['url','name','size','dur','poll','votes','lat','lng','cuid','cname','reply','mentions'].forEach(k=>{if(m[k]!==undefined)u[k]=f.delete()});
  try{await db.collection('msgs').doc(m.id).update(u);toast('Pesan dihapus untuk semua')}catch(e){toast('Gagal menghapus: '+(e.code||'error'))}
}
function delMsg(m){
  const mod=m.chat==='general'&&(isOwnerMe()||(isAdm(me)&&!!users[m.from]&&users[m.from].role!=='owner'));
  if(!((m.from===uid||mod)&&m.id)){if(m.chat==='general'&&m.from!==uid)toast(isAdm(me)?'Admin tidak bisa menghapus pesan OWNER':'Hapus untuk semua hanya untuk OWNER dan Admin');delLocal(m);return}
  actionSheet([['trash','Hapus untuk saya',()=>delLocal(m),true],['trash','Hapus untuk semua',()=>delAll(m),true]],h('h2',null,'Hapus pesan?'));
}
/* ===== Mention, teks kaya ===== */
function richText(m){
  const text=String(m.text||''),marks=[];
  (Array.isArray(m.mentions)?m.mentions:[]).forEach(id=>{const n=(users[id]||{}).name;if(n)marks.push('@'+n)});
  if(chatQ)marks.push(chatQ);
  if(!marks.length)return document.createTextNode(text);
  const re=new RegExp('('+marks.map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')','gi'),f=document.createDocumentFragment();
  text.split(re).forEach((t,i)=>{if(!t)return;if(i%2)f.append(h('span',t[0]==='@'?'mn':'hl',t));else f.append(document.createTextNode(t))});
  return f;
}
function mentCheck(inp){
  const box=$('#mnl');if(!box)return;
  const info=chatInfo(openChat);if(!info.group){box.hidden=true;return}
  const mt=/(^|\s)@([^\s@]{0,20})$/.exec(inp.value);
  if(!mt){box.hidden=true;return}
  const qq=mt[2].toLowerCase(),ids=openChat==='general'?Object.keys(users):((myG[openChat.slice(2)]||{}).members||[]);
  const c=ids.filter(id=>id!==uid&&users[id]&&(users[id].name||'').toLowerCase().includes(qq)).slice(0,5);
  box.textContent='';if(!c.length){box.hidden=true;return}
  c.forEach(id=>{const u=users[id],b=h('button','mnr');b.append(avatar(u),h('span',null,u.name));b.onclick=()=>{inp.value=inp.value.replace(/@([^\s@]{0,20})$/,'@'+u.name+' ');mentSet[u.name]=id;box.hidden=true;inp.focus()};box.append(b)});
  box.hidden=false;
}
/* ===== Polling, lokasi, kontak ===== */
function pollCreate(){
  const chat=openChat,o=h('div','sheet'),box=h('div','sc'),q=h('input','fld'),opts=[];
  q.placeholder='Pertanyaan';q.maxLength=120;box.append(h('h2',null,'Buat polling'),q);
  for(let i=0;i<4;i++){const x=h('input','fld');x.placeholder='Pilihan '+(i+1)+(i<2?'':' (opsional)');x.maxLength=40;opts.push(x);box.append(x)}
  const err=h('div','err'),go=h('button','mini','Kirim polling');
  go.onclick=async()=>{
    const qq=q.value.trim(),oo=opts.map(x=>x.value.trim()).filter(Boolean);
    if(!qq||oo.length<2){err.textContent='Isi pertanyaan dan minimal 2 pilihan';return}
    go.disabled=true;
    try{await db.collection('msgs').add(withReply({chat,from:uid,type:'poll',text:qq,poll:{o:oo},ts:Date.now()}));sendSnd();o.remove()}catch(e){err.textContent='Gagal: '+(e.code||e.message);go.disabled=false}
  };
  box.append(err,go);o.onclick=e=>{if(e.target===o)o.remove()};o.append(box);document.body.append(o);
}
function pollEl(m){
  const w=h('div','poll'),o=(m.poll&&Array.isArray(m.poll.o))?m.poll.o:[],v=(m.votes&&typeof m.votes==='object')?m.votes:{},tot=Object.keys(v).length,mv=v[uid];
  w.append(h('div','pq','📊 '+m.text));
  o.forEach((t,i)=>{
    const n=Object.values(v).filter(x=>x===i).length,r=h('button','po'+(mv===i?' on':'')),bar=h('i');
    bar.style.width=(tot?Math.round(n*100/tot):0)+'%';
    r.append(bar,h('span',null,String(t)),h('span',null,String(n)));
    r.onclick=e=>{e.stopPropagation();const f=firebase.firestore.FieldValue;db.collection('msgs').doc(m.id).update({['votes.'+uid]:mv===i?f.delete():i}).catch(x=>toast('Gagal memilih: '+(x.code||'error')))};
    w.append(r);
  });
  w.append(h('div','pt2',tot+' suara'));return w;
}
function sendLoc(){
  const chat=openChat;if(!navigator.geolocation){toast('Lokasi tidak didukung di perangkat ini');return}
  toast('Mengambil lokasi…');
  navigator.geolocation.getCurrentPosition(async p=>{
    const lat=+p.coords.latitude.toFixed(5),lng=+p.coords.longitude.toFixed(5);
    try{await db.collection('msgs').add(withReply({chat,from:uid,type:'loc',text:'📍 Lokasi',lat,lng,ts:Date.now()}));sendSnd()}catch(e){toast('Gagal mengirim lokasi: '+(e.code||'error'))}
  },e=>toast(e&&e.code===1?'Izin lokasi ditolak':'Lokasi tidak tersedia'),{enableHighAccuracy:true,timeout:12000,maximumAge:30000});
}
function mapsWeb(lat,lng){return'https://www.google.com/maps/search/?api=1&query='+lat+','+lng}
function openMaps(lat,lng,mode){
  const web=mapsWeb(lat,lng),ua=navigator.userAgent||'',ios=/iPhone|iPad|iPod/.test(ua),and=/Android/i.test(ua);
  if(mode==='web'||(!ios&&!and)){window.open(web,'_blank','noopener');return}
  if(and){location.href='intent://www.google.com/maps/search/?api=1&query='+lat+','+lng+'#Intent;scheme=https;package=com.google.android.apps.maps;S.browser_fallback_url='+encodeURIComponent(web)+';end';return}
  /* iOS: coba aplikasi Google Maps, kalau tidak terbuka dalam ~1,2 dtk buka versi web */
  let left=false;const onv=()=>{if(document.hidden)left=true};document.addEventListener('visibilitychange',onv);
  location.href='comgooglemaps://?q='+lat+','+lng+'&center='+lat+','+lng+'&zoom=16';
  setTimeout(()=>{document.removeEventListener('visibilitychange',onv);if(!left&&!document.hidden)window.open(web,'_blank','noopener')},1200);
}
function locEl(m){
  const ok=Number.isFinite(m.lat)&&Number.isFinite(m.lng)&&Math.abs(m.lat)<=90&&Math.abs(m.lng)<=180,w=h('div','loc');
  if(!ok){w.append(h('div','lp','📍'),h('div','lt','Lokasi'),h('div','tm','Lokasi tidak valid'));return w}
  w.style.cssText='min-width:0;width:min(250px,64vw);max-width:100%;padding:3px;text-align:left;box-sizing:border-box';
  const pvw=h('div','lpv'),fr=h('iframe');
  pvw.style.cssText='position:relative;width:100%;height:150px;border-radius:16px;overflow:hidden;background:rgba(127,127,127,.2);box-shadow:inset 0 0 0 1px rgba(127,127,127,.25)';
  fr.style.cssText='width:100%;height:100%;max-width:100%;border:0;display:block;pointer-events:none';
  fr.src='https://maps.google.com/maps?q='+m.lat+','+m.lng+'&z=16&output=embed&hl=id';
  fr.loading='lazy';fr.setAttribute('referrerpolicy','no-referrer');fr.setAttribute('tabindex','-1');fr.title='Pratinjau lokasi';
  const tap=h('button','lpt');tap.style.cssText='position:absolute;left:0;top:0;right:0;bottom:0;width:100%;height:100%;border:0;background:transparent;padding:0;cursor:pointer';tap.setAttribute('aria-label','Buka di Google Maps');
  tap.onclick=e=>{e.stopPropagation();window.open(mapsWeb(m.lat,m.lng),'_blank','noopener')};
  pvw.append(fr,tap);
  const row=h('div','lbr'),ap=h('button','mini','Buka di aplikasi'),wb=h('button','mini ghost','Buka di web');
  row.style.cssText='display:flex;gap:8px;margin:8px 2px 2px';
  [ap,wb].forEach(x=>{x.style.cssText+=';flex:1;margin:0;padding:9px 6px;border-radius:18px;font-size:13px;min-width:0'});
  ap.onclick=e=>{e.stopPropagation();openMaps(m.lat,m.lng,'app')};wb.onclick=e=>{e.stopPropagation();openMaps(m.lat,m.lng,'web')};
  row.append(ap,wb);
  const t1=h('div','lt','📍 Lokasi'),t2=h('div','tm',m.lat.toFixed(5)+', '+m.lng.toFixed(5));
  t1.style.cssText='margin:8px 4px 0;font-weight:600;text-align:left';t2.style.cssText='margin:0 4px;text-align:left;font-size:12.5px';
  w.append(pvw,t1,t2,row);
  return w;
}
function contactPick(){
  const chat=openChat,o=h('div','sheet'),box=h('div','sc'),list=h('div','res'),ids=myC.filter(id=>users[id]&&id!==uid);
  if(!ids.length)list.append(h('div','empty','Belum ada kontak. Tambah kontak dulu.'));
  ids.forEach(id=>{const u=users[id];list.append(rowEl(u,u.about||'','',0,async()=>{o.remove();try{await db.collection('msgs').add(withReply({chat,from:uid,type:'contact',text:'👤 '+u.name,cuid:id,cname:String(u.name).slice(0,40),ts:Date.now()}));sendSnd()}catch(e){toast('Gagal: '+(e.code||'error'))}}))});
  box.append(h('h2',null,'Kirim kontak'),list);o.onclick=e=>{if(e.target===o)o.remove()};o.append(box);document.body.append(o);
}
function contactEl(m){
  const u=users[m.cuid]||{name:m.cname||'Pengguna'},w=h('div','cc');
  w.append(avatar(u),h('div','cn',u.name||m.cname||'Pengguna'));
  const b=h('button','mini','Lihat');b.onclick=e=>{e.stopPropagation();if(users[m.cuid])showProfile(m.cuid);else toast('Pengguna tidak ditemukan')};w.append(b);return w;
}

/* ===== Stiker ===== */
function loadImg(f){return new Promise((ok,no)=>{const im=new Image(),u=URL.createObjectURL(f);im.onload=()=>{URL.revokeObjectURL(u);ok(im)};im.onerror=()=>no(new Error('Foto tidak bisa dibaca'));im.src=u})}
function rrect(c,x,y,w,hh,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+hh,r);c.arcTo(x+w,y+hh,x,y+hh,r);c.arcTo(x,y+hh,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function stkGet(){try{const a=JSON.parse(localStorage.getItem('rc_stk')||'[]');return Array.isArray(a)?a.filter(safeUrl):[]}catch(e){return[]}}
function stkAdd(u){const a=stkGet().filter(x=>x!==u);a.unshift(u);try{localStorage.setItem('rc_stk',JSON.stringify(a.slice(0,30)));return true}catch(e){toast('Penyimpanan perangkat penuh, hapus beberapa stiker');return false}}
function stkDel(u){try{localStorage.setItem('rc_stk',JSON.stringify(stkGet().filter(x=>x!==u)))}catch(e){}}
function chInvSig(m){const c=chans.find(x=>x.id===m.cid);return c?((c.admins||[]).includes(uid)?'a':(c.adminInv||[]).includes(uid)?'i':'n')+c.name:'x'}
function chinvEl(m){
  const c=chans.find(x=>x.id===m.cid),w=h('div','chiv'),top=h('div','cc'),info=c?chInfo(c):{name:m.cname||'Saluran',color:COLORS[3]},t=h('div','cn');
  t.append(h('div',null,m.adm?'Undangan jadi admin saluran':'Undangan saluran'),h('div','tm',info.name+(c?' · '+(c.fc||0)+' pengikut':'')));
  top.append(avatar(info),t);w.append(top);
  const act=h('div','chia');
  if(!c)act.append(h('div','tm','Saluran tidak ditemukan atau sudah dihapus'));
  else{
    const see=h('button','mini ghost','Lihat saluran');see.onclick=e=>{e.stopPropagation();chView(c.id)};
    if(m.adm&&m.from!==uid){
      if((c.admins||[]).includes(uid))act.append(h('div','tm','Kamu sudah jadi admin'));
      else if((c.adminInv||[]).includes(uid)){const ok=h('button','mini','Terima'),no=h('button','mini ghost','Tolak');ok.onclick=e=>{e.stopPropagation();chAdminAnswer(c,true)};no.onclick=e=>{e.stopPropagation();chAdminAnswer(c,false)};act.append(ok,no)}
      else act.append(h('div','tm','Undangan sudah tidak berlaku'));
    }else if(!follows.includes(c.id)&&c.owner!==uid&&m.from!==uid){const fl=h('button','mini','Ikuti');fl.onclick=e=>{e.stopPropagation();chFollow(c,true);toast('Kamu mengikuti '+c.name)};act.append(fl)}
    act.append(see);
  }
  w.append(act);return w;
}
function stickerEl(m){const pm=premParse(m.url);if(pm){const im=h('img','pst');im.src=premStk(pm[0],pm[1]);im.alt='Stiker';im.onload=()=>{const e=$('#ms');if(e&&e.dataset.stick==='1')e.scrollTop=e.scrollHeight};return im}if(!safeUrl(m.url))return document.createTextNode('[stiker tidak didukung]');const im=h('img');im.src=m.url;im.alt='Stiker';im.onclick=()=>zoom(m.url);im.onload=()=>{const e=$('#ms');if(e&&e.dataset.stick==='1')e.scrollTop=e.scrollHeight};return im}
function stickerPicker(){
  const chat=openChat,o=h('div','sheet'),box=h('div','sc'),g=h('div','stg2'),all=stkGet();
  const nw=h('div','stt2 new','+');nw.onclick=()=>{o.remove();stickerCreate()};g.append(nw);
  all.forEach(u=>{
    const t=h('div','stt2'),im=h('img'),x=h('button','xx','×');im.src=u;x.onclick=e=>{e.stopPropagation();stkDel(u);t.remove()};
    t.append(im,x);
    t.onclick=async()=>{o.remove();try{await db.collection('msgs').add(withReply({chat,from:uid,type:'sticker',text:'',url:u,ts:Date.now()}));sendSnd()}catch(e){toast('Gagal mengirim stiker: '+(e.code||'error'))}};
    g.append(t);
  });
  box.append(h('h2',null,'Stiker'),g);
  if(!all.length)box.append(h('div','tm','Ketuk + untuk membuat stiker dari fotomu.'));
  o.onclick=e=>{if(e.target===o)o.remove()};o.append(box);document.body.append(o);
}
/* Panel stiker di dalam panel emoji: Jelajahi (milik owner) dan Favorit (milikmu) */
let stkLib=null,stkLibTs=0,stkTab=(()=>{try{const v=localStorage.getItem('rc_stkTab');return v==='fav'||v==='prem'?v:'explore'}catch(e){return'explore'}})();
function isOwnerMe(){return !!(me&&me.role==='owner')}
function stkLibAdd(it){if(stkLib)stkLib=[it,...stkLib.filter(x=>x.id!==it.id)]}
async function stkLibLoad(force){
  if(stkLib&&!force&&Date.now()-stkLibTs<600000)return stkLib;
  const sn=await db.collection('stickers').orderBy('ts','desc').limit(60).get();
  stkLib=sn.docs.map(d=>({id:d.id,...d.data()})).filter(x=>safeUrl(x.url));stkLibTs=Date.now();return stkLib;
}
window._stkRefresh=()=>{const c=document.querySelector('#emp .ems');if(c&&c.refresh)c.refresh()};
function stickerPane(box){
  const chat=openChat;let tok=0;
  const sub=h('div','ssub'),tE=h('button',null,'Jelajahi'),tF=h('button',null,'Favorit'),tP=h('button',null,'Premium'),grid=h('div','ssg');
  tE.type=tF.type=tP.type='button';sub.append(tE,tF,tP);box.append(sub,grid);
  const fitTs=()=>{const w=grid.clientWidth;if(w>0)grid.style.setProperty('--ts',Math.floor((w-48)/4)+'px')};try{new ResizeObserver(fitTs).observe(grid)}catch(e){}fitTs();requestAnimationFrame(fitTs);
  const send=async u=>{try{await db.collection('msgs').add(withReply({chat,from:uid,type:'sticker',text:'',url:u,ts:Date.now()}));sendSnd()}catch(e){toast('Gagal mengirim stiker: '+(e.code||'error'))}};
  const addTile=(label,fn)=>{const n=h('button','sst sstn');n.type='button';n.append(h('b',null,'+'),h('span',null,label));n.onclick=fn;grid.append(n)};
  const hint=t=>grid.append(h('div','ssh',t));
  function render(){
    const my=++tok;grid.textContent='';
    tE.classList.toggle('on',stkTab==='explore');tF.classList.toggle('on',stkTab==='fav');tP.classList.toggle('on',stkTab==='prem');
    if(stkTab==='prem'){
      let any=false;
      Object.entries(STK_PACKS).forEach(([pid,pk])=>{
        if(!hasOwn(me,pid))return;any=true;
        const hd=h('div','ssh',pk.n);hd.style.cssText+='font-weight:700;color:var(--tx);padding:6px 6px 0';grid.append(hd);
        pk.items.forEach((_,i)=>{const u=premStkS(pid,i),t=h('div','sst'),im=h('img');im.src=u;im.alt='Stiker';t.onclick=()=>send(premMark(pid,i));t.append(im);grid.append(t)});
      });
      if(!any)hint('Belum punya paket stiker premium. Beli di tab Shop (ikon toko di bawah).');
      return;
    }
    if(stkTab==='fav'){
      const favs=stkGet();
      addTile('Buat stiker',()=>stickerCreate('fav'));
      favs.forEach(u=>{
        const t=h('div','sst'),im=h('img'),x=h('button','ssx','×');x.type='button';im.src=u;im.loading='lazy';im.alt='Stiker';
        x.onclick=e=>{e.stopPropagation();stkDel(u);t.remove()};
        t.onclick=()=>send(u);t.append(im,x);grid.append(t);
      });
      if(!favs.length)hint('Belum ada favorit. Ambil stiker dari Jelajahi dengan menekan ★, atau buat sendiri.');
      return;
    }
    if(isOwnerMe())addTile('Tambah ke Jelajahi',()=>stickerCreate('explore'));
    const ld=h('div','ssh','Memuat stiker…');grid.append(ld);
    stkLibLoad().then(list=>{
      if(my!==tok||!grid.isConnected)return;
      ld.remove();
      list.forEach(it=>{
        const t=h('div','sst'),im=h('img'),st=h('button','ssf','★');st.type='button';im.src=it.url;im.loading='lazy';im.alt='Stiker';
        const mark=()=>st.classList.toggle('on',stkGet().includes(it.url));mark();
        st.onclick=e=>{e.stopPropagation();if(stkGet().includes(it.url)){stkDel(it.url);toast('Dihapus dari Favorit')}else if(stkAdd(it.url))toast('Ditambahkan ke Favorit');mark()};
        t.onclick=()=>send(it.url);t.append(im,st);
        if(isOwnerMe()){
          const x=h('button','ssx','×');x.type='button';let armed=0;
          x.onclick=async e=>{e.stopPropagation();
            if(!armed){armed=1;x.classList.add('ask');x.textContent='Hapus?';setTimeout(()=>{armed=0;x.classList.remove('ask');x.textContent='×'},3000);return}
            try{await db.collection('stickers').doc(it.id).delete();stkLib=(stkLib||[]).filter(y=>y.id!==it.id);t.remove();toast('Stiker dihapus dari Jelajahi')}catch(err){toast('Gagal menghapus: '+(err.code||'error'))}};
          t.append(x);
        }
        grid.append(t);
      });
      if(!list.length)hint(isOwnerMe()?'Jelajahi masih kosong. Ketuk + untuk menambah stiker buatanmu.':'Belum ada stiker di Jelajahi.');
    }).catch(e=>{if(my!==tok||!grid.isConnected)return;ld.textContent=e.code==='permission-denied'?'Jelajahi belum aktif: pasang aturan Firestore terbaru (bagian stickers).':'Gagal memuat stiker: '+(e.code||'error')});
  }
  const setT=k=>{stkTab=k;try{localStorage.setItem('rc_stkTab',k)}catch(e){}render()};
  tE.onclick=()=>setT('explore');tF.onclick=()=>setT('fav');tP.onclick=()=>setT('prem');
  box.refresh=render;render();
}
function stickerCreate(target){pickFile('image/*',f=>stkEditor(f,target))}
async function stkEditor(file,target){
  let im;try{im=await loadImg(file)}catch(e){toast(e.message);return}
  const SZ=384,o=h('div','stke'),top=h('div','stkt'),cbx=h('div','stkc'),cv=h('canvas'),bar=h('div','stkb'),r1=h('div','stkr'),r2=h('div','stkr'),pal=h('div','stkp'),sl=h('input'),ti=h('input','fld');
  cv.width=cv.height=SZ;const ctx=cv.getContext('2d'),mm=Math.min(im.width,im.height);
  const COL=['#ffffff','#000000','#ff3b30','#ff9500','#ffd60a','#34c759','#0a84ff','#bf5af2'];
  let tool='text',color=COL[0],bw=8,ts=44,texts=[],strokes=[],hist=[],cur=null,sel=-1,drag=null,exporting=false;
  function draw(){
    ctx.clearRect(0,0,SZ,SZ);ctx.save();rrect(ctx,0,0,SZ,SZ,44);ctx.clip();
    ctx.drawImage(im,(im.width-mm)/2,(im.height-mm)/2,mm,mm,0,0,SZ,SZ);
    strokes.concat(cur?[cur]:[]).forEach(st=>{ctx.strokeStyle=st.c;ctx.lineWidth=st.w;ctx.lineCap=ctx.lineJoin='round';ctx.beginPath();st.p.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));if(st.p.length===1)ctx.lineTo(st.p[0][0]+.1,st.p[0][1]);ctx.stroke()});
    texts.forEach((t,i)=>{
      ctx.font='800 '+t.s+'px system-ui,-apple-system,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
      ctx.lineJoin='round';ctx.lineWidth=Math.max(3,t.s/7);ctx.strokeStyle=t.c==='#000000'?'#ffffff':'#000000';ctx.strokeText(t.t,t.x,t.y);
      ctx.fillStyle=t.c;ctx.fillText(t.t,t.x,t.y);
      if(i===sel&&!exporting){const w=ctx.measureText(t.t).width;ctx.setLineDash([6,5]);ctx.lineWidth=2;ctx.strokeStyle='#34d399';ctx.strokeRect(t.x-w/2-8,t.y-t.s/2-6,w+16,t.s+12);ctx.setLineDash([])}
    });
    ctx.restore();
  }
  const pos=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*SZ/r.width,(e.clientY-r.top)*SZ/r.height]};
  const hit=(x,y)=>{for(let i=texts.length-1;i>=0;i--){const t=texts[i];ctx.font='800 '+t.s+'px system-ui,sans-serif';const w=ctx.measureText(t.t).width;if(Math.abs(x-t.x)<=w/2+10&&Math.abs(y-t.y)<=t.s/2+10)return i}return -1};
  cv.onpointerdown=e=>{
    e.preventDefault();const[x,y]=pos(e);try{cv.setPointerCapture(e.pointerId)}catch(_){}
    if(tool==='draw'){cur={c:color,w:bw,p:[[x,y]]}}
    else{sel=hit(x,y);if(sel>=0){drag={dx:texts[sel].x-x,dy:texts[sel].y-y};ts=texts[sel].s;sl.value=ts}}
    draw();
  };
  cv.onpointermove=e=>{const[x,y]=pos(e);if(cur){cur.p.push([x,y]);draw()}else if(drag&&sel>=0){texts[sel].x=x+drag.dx;texts[sel].y=y+drag.dy;draw()}};
  const up=()=>{if(cur){strokes.push(cur);hist.push('s');cur=null}drag=null;draw()};
  cv.onpointerup=up;cv.onpointercancel=up;
  const tb=(label,fn)=>{const b=h('button','mini ghost',label);b.onclick=fn;return b};
  const setTool=t=>{tool=t;r2.style.display=t==='text'?'flex':'none';sl.min=t==='text'?18:2;sl.max=t==='text'?90:40;sl.value=t==='text'?ts:bw;bt.classList.toggle('on',t==='text');bd.classList.toggle('on',t==='draw');if(t==='draw')sel=-1;draw()};
  const bt=tb('🔤 Teks',()=>setTool('text')),bd=tb('✏️ Lukis',()=>setTool('draw'));
  const undo=tb('↩️ Urungkan',()=>{const k=hist.pop();if(k==='s')strokes.pop();else if(k==='t'){texts.pop();sel=-1}draw()});
  const del=tb('🗑️ Hapus teks',()=>{if(sel>=0){texts.splice(sel,1);sel=-1;const i=hist.lastIndexOf('t');if(i>=0)hist.splice(i,1);draw()}});
  r1.append(bt,bd,undo,del);
  ti.placeholder='Tulis teks…';ti.maxLength=30;const add=h('button','mini','Tambah');
  add.onclick=()=>{const v=ti.value.trim();if(!v)return;texts.push({t:v,x:SZ/2,y:SZ/2,s:ts,c:color});sel=texts.length-1;hist.push('t');ti.value='';draw()};
  r2.append(ti,add);
  COL.forEach(c=>{const d=h('i');d.style.background=c;d.onclick=()=>{color=c;[...pal.children].forEach(x=>x.classList.toggle('on',x===d));if(tool==='text'&&sel>=0)texts[sel].c=c;draw()};if(c===color)d.classList.add('on');pal.append(d)});
  sl.type='range';sl.className='stks';sl.oninput=()=>{if(tool==='text'){ts=+sl.value;if(sel>=0)texts[sel].s=ts}else bw=+sl.value;draw()};
  const cancel=h('button','mini ghost','Batal'),save=h('button','mini',target==='explore'?'Tambah ke Jelajahi':'Simpan stiker');
  cancel.onclick=()=>o.remove();
  save.onclick=async()=>{
    sel=-1;exporting=true;draw();
    let url=cv.toDataURL('image/webp',.85);
    const lim=target==='explore'?280000:650000;
    if(!url.startsWith('data:image/webp')||url.length>lim){const t=document.createElement('canvas');t.width=t.height=256;t.getContext('2d').drawImage(cv,0,0,256,256);url=t.toDataURL('image/webp',.75)}
    exporting=false;
    if(url.length>(target==='explore'?280000:850000)){toast('Stiker terlalu besar, coba foto lain');draw();return}
    const done=()=>{o.remove();if(window._stkRefresh)_stkRefresh()};
    if(target==='explore'){
      if(!isOwnerMe()){toast('Hanya owner yang bisa menambah ke Jelajahi');return}
      save.disabled=true;
      try{const it={url,by:uid,ts:Date.now()},ref=await db.collection('stickers').add(it);stkLibAdd({id:ref.id,...it});toast('Stiker ditambahkan ke Jelajahi');done()}
      catch(e){save.disabled=false;toast(e.code==='permission-denied'?'Ditolak: pasang aturan Firestore terbaru (stickers)':'Gagal menambah stiker: '+(e.code||'error'));draw()}
      return;
    }
    if(stkAdd(url)){toast('Stiker disimpan ke Favorit');done()}
  };
  top.append(cancel,h('b',null,'Buat stiker'),save);cbx.append(cv);bar.append(r1,r2,pal,sl);o.append(top,cbx,bar);document.body.append(o);setTool('text');
}
/* ===== Saluran ===== */
function saveFollows(next){follows=next;fillBody();return db.doc('contacts/'+uid).set({list:Array.from(new Set(myC)),follows:next},{merge:true}).catch(()=>toast('Gagal menyimpan'))}
function chFollow(c,on){
  saveFollows(on?follows.concat(c.id):follows.filter(x=>x!==c.id));
  const cr=db.collection('channels').doc(c.id),m=cr.collection('members').doc(uid);
  cr.update({fc:firebase.firestore.FieldValue.increment(on?1:-1)}).catch(()=>{});
  (on?m.set({uid,ts:Date.now()}):m.delete()).catch(()=>{});
}
function chStart(){
  if(chOn||!db)return;chOn=true;
  db.collection('channels').orderBy('ts','desc').limit(30).onSnapshot(sn=>{
    chans=sn.docs.map(x=>Object.assign({id:x.id},x.data()));
    if(chCur&&!chans.some(c=>c.id===chCur)){chClose();toast('Saluran ini sudah dihapus');return}
    chPaintHead();
    if(ready&&screen==='main'&&!document.getElementById('sv'))fillBody();
  },()=>{});
}
function chInfo(c){return{name:c.name,color:c.color||COLORS[3],photo:c.photo}}
function chSection(b){
  chStart();
  const hd=h('div','chh'),pl=h('button','mini','+ Buat saluran');pl.onclick=chCreate;hd.append(h('b',null,'Saluran'),pl);b.append(hd);
  chans.filter(c=>(c.adminInv||[]).includes(uid)&&!(c.admins||[]).includes(uid)).forEach(c=>{
    const r=h('div','chr'),i=h('div','ci'),ok=h('button','mini','Terima'),no=h('button','mini ghost','Tolak');
    i.append(h('div','cn','Undangan admin: '+c.name),h('div','tm','Kamu diundang jadi admin saluran ini'));
    ok.onclick=()=>chAdminAnswer(c,true);no.onclick=()=>chAdminAnswer(c,false);r.append(avatar(chInfo(c)),i,ok,no);b.append(r);
  });
  const mine=chans.filter(c=>follows.includes(c.id)||c.owner===uid),rest=chans.filter(c=>!mine.includes(c));
  mine.sort((a,c)=>((c.last&&c.last.ts)||c.ts)-((a.last&&a.last.ts)||a.ts));
  if(!mine.length)b.append(h('div','tm stn',chans.length?'Kamu belum mengikuti saluran. Ikuti saluran di bawah.':'Belum ada saluran. Buat yang pertama!'));
  mine.forEach(c=>{
    const un=!!(c.last&&c.last.ts>(chSeen[c.id]||0)&&c.owner!==uid);
    const el=rowEl(chInfo(c),c.last?c.last.t:(c.about||'Saluran baru'),c.last?tf(c.last.ts):'',0,()=>chView(c.id));
    const nme=el.querySelector('.nm');if(un&&nme)nme.append(h('span','cdot'));
    b.append(el);
  });
  if(rest.length){
    b.append(h('div','chh2','Temukan saluran'));
    rest.forEach(c=>{
      const r=h('div','chr'),i=h('div','ci'),bt=h('button','mini','Ikuti');
      i.append(h('div','cn',c.name),h('div','tm',(c.fc||0)+' pengikut'+(c.about?' · '+c.about:'')));
      bt.onclick=e=>{e.stopPropagation();chFollow(c,true);toast('Kamu mengikuti '+c.name)};
      r.append(avatar(chInfo(c)),i,bt);r.onclick=()=>chView(c.id);b.append(r);
    });
  }
}
function chCreate(){
  const o=h('div','sheet'),box=h('div','sc'),nm=h('input','fld'),ab=h('input','fld'),pk=h('button','mini ghost','Pilih foto (opsional)'),err=h('div','err'),go=h('button','btn','Buat saluran');
  let photo='';nm.placeholder='Nama saluran';nm.maxLength=30;ab.placeholder='Deskripsi singkat';ab.maxLength=120;pk.style.alignSelf='center';
  pk.onclick=()=>pickFile('image/*',async f=>{try{photo=await squarePhoto(f,160,.7);pk.textContent='Foto dipilih ✓'}catch(e){err.textContent=e.message}});
  go.onclick=async()=>{
    const n=nm.value.trim();if(!n){err.textContent='Isi nama saluran';return}
    go.disabled=true;
    try{
      const d={name:n,about:ab.value.trim(),owner:uid,ts:Date.now(),fc:1,color:(me&&me.color)||COLORS[3]};if(photo)d.photo=photo;
      const r=await db.collection('channels').add(d);
      chans.unshift(Object.assign({id:r.id},d));saveFollows(follows.concat(r.id));db.collection('channels').doc(r.id).collection('members').doc(uid).set({uid,ts:d.ts}).catch(()=>{});o.remove();toast('Saluran dibuat');chView(r.id);
    }catch(e){err.textContent='Gagal: '+(e.code||e.message);go.disabled=false}
  };
  box.append(h('h2',null,'Buat saluran'),nm,ab,pk,err,go);o.onclick=e=>{if(e.target===o)o.remove()};o.append(box);document.body.append(o);
}
let chpId=null,chpMemUn=null,chpMem=[];
const chMemSync={};
function chCanPost(c){return !!c&&(c.owner===uid||(c.admins||[]).includes(uid))}
function dayLabel(ts){const d=new Date(ts),n=new Date(),y=new Date(n.getTime()-864e5);return d.toDateString()===n.toDateString()?'Hari ini':d.toDateString()===y.toDateString()?'Kemarin':d.toLocaleDateString(LOC(),{day:'numeric',month:'long',year:'numeric'})}
function chPaintHead(){
  const c=chans.find(x=>x.id===chCur);
  if(chRef&&c){
    chRef.t.textContent=c.name;chRef.s.textContent=(c.fc||0)+' pengikut'+(c.about?' · '+c.about:'');
    chRef.f.hidden=c.owner===uid;chRef.f.textContent=follows.includes(c.id)?'Berhenti':'Ikuti';
    const can=chCanPost(c);chRef.cm.hidden=!can;chRef.ro.hidden=can;
  }
  if(chpId)chpBuild();
}
function chClose(){
  chpClose();
  if(chUn){chUn();chUn=null}chCur=null;chRef=null;
  const o=document.getElementById('chv');if(o)o.remove();
  if(ready&&screen==='main')fillBody();
}
function chAdminAnswer(c,ok){
  const f=firebase.firestore.FieldValue;
  db.collection('channels').doc(c.id).update(ok?{admins:f.arrayUnion(uid),adminInv:f.arrayRemove(uid)}:{adminInv:f.arrayRemove(uid)})
    .then(()=>{toast(ok?'Kamu sekarang admin saluran '+c.name:'Undangan ditolak');if(ok&&!follows.includes(c.id))chFollow(c,true)})
    .catch(e=>toast('Gagal: '+(e.code||'error')));
}
function chInvite(c,adm){
  const o=h('div','sheet'),box=h('div','sc'),list=h('div','res'),ids=myC.filter(i=>users[i]&&i!==uid);
  box.append(h('h2',null,adm?'Undang jadi admin':'Undang ke saluran'));
  if(!ids.length)list.append(h('div','empty','Belum ada kontak. Tambah kontak dulu.'));
  ids.forEach(i=>{
    const u=users[i],dis=adm&&(c.owner===i||(c.admins||[]).includes(i)||(c.adminInv||[]).includes(i));
    let sent=false;
    const r=rowEl(u,dis?'Sudah admin atau sudah diundang':(u.about||''),'',0,async()=>{
      if(dis||sent)return;sent=true;
      try{
        if(adm)await db.collection('channels').doc(c.id).update({adminInv:firebase.firestore.FieldValue.arrayUnion(i)});
        await db.collection('msgs').add({chat:dmId(i),from:uid,type:'chinv',cid:c.id,cname:c.name,adm:!!adm,text:(adm?'📢 Undangan admin saluran: ':'📢 Undangan saluran: ')+c.name,ts:Date.now()});
        const l2=r.querySelector('.l2');if(l2)l2.append(h('span','pn','✓ terkirim'));toast('Undangan terkirim ke '+u.name);
      }catch(e){sent=false;toast('Gagal mengundang: '+(e.code||'error'))}
    });
    if(dis)r.style.opacity='.5';
    list.append(r);
  });
  box.append(list);o.onclick=e=>{if(e.target===o)o.remove()};o.append(box);document.body.append(o);
}
function chEdit(c){
  const o=h('div','sheet'),box=h('div','sc'),nm=h('input','fld'),ab=h('input','fld'),pk=h('button','mini ghost','Ganti foto'),err=h('div','err'),go=h('button','btn','Simpan');
  nm.value=c.name;nm.maxLength=30;nm.placeholder='Nama saluran';ab.value=c.about||'';ab.maxLength=120;ab.placeholder='Deskripsi';pk.style.alignSelf='center';let photo='';
  pk.onclick=()=>pickFile('image/*',async f=>{try{photo=await squarePhoto(f,160,.7);pk.textContent='Foto baru dipilih ✓'}catch(e){err.textContent=e.message}});
  go.onclick=async()=>{
    const n=nm.value.trim();if(!n){err.textContent='Nama tidak boleh kosong';return}
    go.disabled=true;const d={name:n,about:ab.value.trim()};if(photo)d.photo=photo;
    try{await db.collection('channels').doc(c.id).update(d);o.remove();toast('Profil saluran diperbarui')}catch(e){err.textContent='Gagal: '+(e.code||e.message);go.disabled=false}
  };
  box.append(h('h2',null,'Ubah profil saluran'),nm,ab,pk,err,go);o.onclick=e=>{if(e.target===o)o.remove()};o.append(box);document.body.append(o);
}
function chpClose(){if(chpMemUn){chpMemUn();chpMemUn=null}chpId=null;chpMem=[];const o=document.getElementById('chp');if(o)o.remove()}
function chProfile(id){
  if(!chans.some(x=>x.id===id))return;
  chpClose();chpId=id;
  const o=h('div','chp'),hd=h('div','ch ci-top'),bk=h('button','bk'),sc=h('div','chps');o.id='chp';
  bk.append(ico('back'));bk.onclick=chpClose;hd.append(bk,h('b',null,'Profil saluran'));o.append(hd,sc);document.body.append(o);
  chpMemUn=db.collection('channels').doc(id).collection('members').orderBy('ts','desc').limit(100).onSnapshot(sn=>{chpMem=sn.docs.map(x=>x.data());chpBuild()},()=>{});
  chpBuild();
}
function chpBuild(){
  const o=document.getElementById('chp');if(!o||!chpId)return;
  const c=chans.find(x=>x.id===chpId);if(!c){chpClose();return}
  const sc=o.querySelector('.chps'),top=sc.scrollTop,isO=c.owner===uid,isA=(c.admins||[]).includes(uid),adm=(c.admins||[]).filter(i=>i!==c.owner);
  sc.textContent='';
  const ctr=el=>{el.style.textAlign='center';return el};
  const av=avatar(chInfo(c));Object.assign(av.style,{width:'104px',height:'104px',fontSize:'44px',margin:'6px auto 0',flex:'none'});
  sc.append(av,ctr(h('h2',null,c.name)),ctr(h('div','tm',(c.fc||0)+' pengikut')));
  if(c.about)sc.append(ctr(h('div',null,c.about)));
  sc.append(ctr(h('div','tm','Dibuat '+new Date(c.ts).toLocaleDateString(LOC(),{day:'numeric',month:'long',year:'numeric'}))));
  const row=h('div','chacts');
  if(!isO){const f=h('button','mini',follows.includes(c.id)?'Berhenti':'Ikuti');f.onclick=()=>{const on=!follows.includes(c.id);chFollow(c,on);toast(on?'Kamu mengikuti '+c.name:'Berhenti mengikuti')};row.append(f)}
  const iv=h('button','mini ghost','Undang kontak');iv.onclick=()=>chInvite(c,false);row.append(iv);
  if(isO){const ed=h('button','mini ghost','Ubah profil');ed.onclick=()=>chEdit(c);row.append(ed)}
  sc.append(row);
  const pRow=(id,role,fn)=>{const u=users[id]||{name:'Pengguna',color:COLORS[7]},r=h('div','chr'),i=h('div','ci');i.append(nameEl(u,'cn'),h('div','tm',role));r.append(avatar(u),i);if(fn)r.onclick=fn;return r};
  sc.append(h('div','chh2','Pengelola'));
  sc.append(pRow(c.owner,'Pemilik',users[c.owner]&&c.owner!==uid?()=>showProfile(c.owner):null));
  adm.forEach(id=>sc.append(pRow(id,'Admin'+(isO?' · ketuk untuk mengelola':''),isO?()=>actionSheet([['trash','Hapus dari admin',()=>db.collection('channels').doc(c.id).update({admins:firebase.firestore.FieldValue.arrayRemove(id)}).then(()=>toast('Admin dihapus')).catch(e=>toast('Gagal: '+(e.code||'error'))),true]],h('h2',null,(users[id]||{}).name||'Admin')):null)));
  if(isO){
    const pend=(c.adminInv||[]).filter(i=>!(c.admins||[]).includes(i)).map(i=>(users[i]||{}).name).filter(Boolean);
    if(pend.length)sc.append(h('div','tm','Menunggu jawaban: '+pend.join(', ')));
    const ia=h('button','mini ghost','Undang kontak jadi admin');ia.style.alignSelf='center';ia.onclick=()=>chInvite(c,true);sc.append(ia);
  }else if(isA){
    const la=h('button','mini ghost','Keluar dari admin');la.style.alignSelf='center';
    la.onclick=()=>db.collection('channels').doc(c.id).update({admins:firebase.firestore.FieldValue.arrayRemove(uid)}).then(()=>toast('Kamu bukan admin lagi')).catch(e=>toast('Gagal: '+(e.code||'error')));
    sc.append(la);
  }
  sc.append(h('div','chh2','Pengikut ('+chpMem.length+(chpMem.length>=100?'+':'')+')'));
  const L=chpMem.filter(m=>m&&users[m.uid]);
  if(!L.length)sc.append(h('div','tm','Belum ada data pengikut yang bisa ditampilkan.'));
  L.forEach(m=>sc.append(pRow(m.uid,m.uid===uid?'Kamu':(users[m.uid].about||''),m.uid!==uid?()=>showProfile(m.uid):null)));
  if(isO){
    const dl=h('button','mini ghost','Hapus saluran');dl.style.cssText='align-self:center;color:#ff5a5a;margin-top:10px';
    dl.onclick=()=>actionSheet([['trash','Hapus saluran selamanya',async()=>{try{await db.collection('channels').doc(c.id).delete();toast('Saluran dihapus')}catch(e){toast('Gagal menghapus: '+(e.code||'error'))}},true]],h('h2',null,c.name));
    sc.append(dl);
  }
  sc.scrollTop=top;
}
function chView(id){
  const c=chans.find(x=>x.id===id);if(!c)return;
  chClose();chCur=id;chSeen[id]=Date.now();try{localStorage.setItem('rc_chseen',JSON.stringify(chSeen))}catch(e){}
  if(follows.includes(id)&&!chMemSync[id]){chMemSync[id]=1;db.collection('channels').doc(id).collection('members').doc(uid).set({uid,ts:Date.now()}).catch(()=>{})}
  const o=h('div','chv'),hd=h('div','ch ci-top'),bk=h('button','bk'),nm=h('div'),fb=h('button','mini'),mb=ib('more'),list=h('div','chm'),av=avatar(chInfo(c));
  o.id='chv';bk.append(ico('back'));bk.onclick=chClose;
  const t=h('div','cn'),sb=h('div','tm');nm.append(t,sb);nm.style.cssText='flex:1;min-width:0;cursor:pointer';av.style.cursor='pointer';
  av.onclick=nm.onclick=()=>chProfile(id);
  fb.onclick=()=>{const cc=chans.find(x=>x.id===id);if(cc){const on=!follows.includes(id);chFollow(cc,on);toast(on?'Kamu mengikuti '+cc.name:'Berhenti mengikuti')}};
  mb.onclick=()=>{const cc=chans.find(x=>x.id===id);if(cc)actionSheet([['user','Profil saluran',()=>chProfile(id)],['userplus','Undang kontak',()=>chInvite(cc,false)]],h('h2',null,cc.name))};
  hd.append(bk,av,nm,fb,mb);
  const cm=h('div','cp'),inp=h('input'),at=h('button','at'),sd=h('button'),ro=h('div','chro','Hanya pemilik dan admin yang dapat mengirim kiriman');
  inp.placeholder='Tulis kiriman…';inp.maxLength=1000;inp.autocomplete='off';at.append(ico('image'));sd.append(ico('send'));
  const post=async url=>{
    const text=inp.value.trim();if(!text&&!url)return;inp.value='';
    const n=Date.now(),b=db.batch(),cr=db.collection('channels').doc(id),np=cr.collection('posts').doc(),d={from:uid,text,ts:n};
    if(url)d.url=url;b.set(np,d);b.update(cr,{last:{t:(url?'📷 ':'')+(text||'Foto').slice(0,60),ts:n}});
    try{await b.commit()}catch(e){toast('Gagal mengirim: '+(e.code||'error'));inp.value=text}
  };
  sd.onclick=()=>post();inp.onkeydown=e=>{if(e.key==='Enter')post()};
  at.onclick=()=>pickFile('image/*',async f=>{busy('Menyiapkan foto…');try{let d=await shrink(f,720,.72);if(d.length>800000)d=await shrink(f,540,.6);await post(d)}catch(e){toast((e&&e.message)||'Gagal')}finally{busy('')}});
  cm.append(at,inp,sd);
  o.append(hd,list,cm,ro);document.body.append(o);
  chRef={t,s:sb,f:fb,cm,ro};chPaintHead();
  const pr=db.collection('channels').doc(id).collection('posts');
  chUn=pr.orderBy('ts','desc').limit(40).onSnapshot(sn=>{
    const L=sn.docs.map(x=>Object.assign({id:x.id},x.data())).reverse(),cc=chans.find(x=>x.id===id)||c,can=chCanPost(cc);
    list.textContent='';
    if(!L.length)list.append(h('div','empty',can?'Belum ada kiriman. Tulis yang pertama di bawah.':'Belum ada kiriman.'));
    let last='';
    L.forEach(p=>{
      const dl=dayLabel(p.ts);if(dl!==last){last=dl;list.append(h('div','dsep',dl))}
      const b=h('div','b');
      const sn2=h('div','sn',cc.name+(p.from&&p.from!==cc.owner&&users[p.from]?' · '+users[p.from].name:''));sn2.style.color=cc.color||COLORS[3];b.append(sn2);
      if(p.url&&safeUrl(p.url)){const im=h('img');im.src=p.url;im.alt='Foto';im.onclick=()=>zoom(p.url);b.append(im)}
      if(p.text)b.append(h('div',null,p.text));
      b.append(h('small',null,tf(p.ts)));
      if(can)longPress(b,()=>actionSheet([['trash','Hapus kiriman',()=>pr.doc(p.id).delete().catch(e=>toast('Gagal: '+(e.code||'error'))),true]],h('h2',null,'Kiriman')));
      list.append(b);
    });
    list.scrollTop=list.scrollHeight;
  },e=>toast('Gagal memuat kiriman: '+(e.code||'error')));
}
/* ===== Kunci aplikasi (PIN) ===== */
const PIN_K='rc_pin';
function pinOn(){try{return !!localStorage.getItem(PIN_K)}catch(e){return false}}
function pinHash(p){return sha256('rc-pin|'+p)}
function showLock(){
  if(document.getElementById('lk')||!pinOn())return;
  const o=h('div','lk'),dots=h('div','lkd'),pad=h('div','lkp'),msg=h('div','tm'),len=4;o.id='lk';let v='';
  for(let i=0;i<len;i++)dots.append(h('i'));
  const upd=()=>Array.from(dots.children).forEach((d,i)=>d.classList.toggle('on',i<v.length));
  const press=async k=>{
    if(k==='<'){v=v.slice(0,-1);upd();return}if(v.length>=len)return;v+=k;upd();
    if(v.length===len){let ok=false;try{ok=(await pinHash(v))===localStorage.getItem(PIN_K)}catch(e){}
      if(ok){o.remove();unlockedAt=Date.now()}else{msg.textContent='PIN salah';v='';setTimeout(upd,150)}}
  };
  ['1','2','3','4','5','6','7','8','9','','0','<'].forEach(k=>{const b=h('button','lkk',k==='<'?'⌫':k);if(!k)b.style.visibility='hidden';b.onclick=()=>press(k);pad.append(b)});
  o.append(h('h2',null,'RafChat terkunci'),h('div','tm','Masukkan PIN'),dots,msg,pad);document.body.append(o);
}
function pinMenu(btn){
  const on=pinOn(),o=h('div','sheet'),box=h('div','sc'),a=h('input','fld'),b2=h('input','fld'),err=h('div','err'),go=h('button','btn',on?'Matikan kunci':'Aktifkan kunci');
  [a,b2].forEach(x=>{x.type='password';x.inputMode='numeric';x.maxLength=4;x.autocomplete='off'});
  a.placeholder=on?'PIN saat ini':'PIN baru (4 angka)';b2.placeholder='Ulangi PIN';
  box.append(h('h2',null,'Kunci aplikasi'),a);if(!on)box.append(b2);
  box.append(h('div','tm',on?'Masukkan PIN untuk mematikan kunci.':'Kunci hanya tersimpan di perangkat ini. Kalau lupa PIN, data situs harus dihapus lewat pengaturan browser.'),err,go);
  go.onclick=async()=>{
    if(!/^\d{4}$/.test(a.value)){err.textContent='PIN harus 4 angka';return}
    try{
      if(on){if((await pinHash(a.value))!==localStorage.getItem(PIN_K)){err.textContent='PIN salah';return}localStorage.removeItem(PIN_K);toast('Kunci dimatikan')}
      else{if(a.value!==b2.value){err.textContent='PIN tidak sama';return}localStorage.setItem(PIN_K,await pinHash(a.value));unlockedAt=Date.now();toast('Kunci aktif')}
    }catch(e){err.textContent='Gagal menyimpan di perangkat ini';return}
    if(btn)btn.textContent=pinOn()?'Kunci aplikasi: aktif':'Kunci aplikasi (PIN)';o.remove();
  };
  o.onclick=e=>{if(e.target===o)o.remove()};o.append(box);document.body.append(o);
}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')hiddenAt=Date.now();else if(hiddenAt&&Date.now()-hiddenAt>30000)showLock()});
showLock();
/* ===== Ekspor chat, pesan berbintang, undang teman ===== */
function exportChat(){
  const info=chatInfo(openChat),L=msgs.filter(m=>m.chat===openChat&&!m.del).slice().reverse();
  if(!L.length){toast('Belum ada pesan untuk diekspor');return}
  const lines=L.map(m=>{const d=new Date(m.ts),n=m.from===uid?(me&&me.name)||'Aku':((users[m.from]||{}).name||'Pengguna');return '['+d.toLocaleDateString(LOC())+' '+d.toLocaleTimeString(LOC(),{hour:'2-digit',minute:'2-digit'})+'] '+n+': '+(m.type&&m.type!=='poll'?pv(m):(m.type==='poll'?'📊 '+m.text:(m.text||'')))});
  const blob=new Blob([lines.join('\n')],{type:'text/plain;charset=utf-8'}),a=document.createElement('a');
  a.href=URL.createObjectURL(blob);a.download='Obrolan '+(info.name||'chat').replace(/[^\w ]+/g,'').trim()+'.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),3000);
  toast('Obrolan diekspor ('+L.length+' pesan)');
}
function starList(){
  const L=msgs.filter(m=>m.chat===openChat&&stars[m.id]&&!m.del);
  if(!L.length){toast('Belum ada pesan berbintang di chat ini');return}
  const o=h('div','sheet'),box=h('div','sc'),list=h('div','res');
  L.forEach(m=>{
    const r=h('div','row'),i=h('div');
    i.append(h('div','nm',m.from===uid?'Kamu':((users[m.from]||{}).name||'Pengguna')),h('div','tm',String(pv(m)).slice(0,80)+' · '+tf(m.ts)));r.append(i);
    r.onclick=()=>{o.remove();const t=document.querySelector('#ms [data-id="'+String(m.id).replace(/"/g,'')+'"]');if(t){t.scrollIntoView({block:'center',behavior:'smooth'});t.classList.add('flash');setTimeout(()=>t.classList.remove('flash'),1500)}else toast('Pesan tidak ada di riwayat yang dimuat')};
    list.append(r);
  });
  box.append(h('h2',null,'Pesan berbintang'),list);o.onclick=e=>{if(e.target===o)o.remove()};o.append(box);document.body.append(o);
}
/* ===== Akun: ID acak + saldo RC ===== */
const RC_START=5000,WA_BUY='https://wa.me/6283891486330';
/* Katalog item. Harga di sini HARUS sama dengan peta harga di firestore.rules (fungsi prices()). */
const FRAMES={
  fr1:{n:'Bingkai Neon',price:15000,cls:'fr-neon',obj:'<svg viewBox="0 0 100 100" aria-hidden="true"><g transform="translate(16 26) rotate(-20)"><path class="o-zap" style="animation-delay:-0s" fill="#eafff3" stroke="#12d66b" stroke-width="1.5" stroke-linejoin="round" d="M2-10L-6 2H-1L-3 10L6-3H1Z"/></g><g transform="translate(86 70) rotate(-10)"><path class="o-zap" style="animation-delay:-0.7s" fill="#eafff3" stroke="#12d66b" stroke-width="1.5" stroke-linejoin="round" d="M2-10L-6 2H-1L-3 10L6-3H1Z"/></g></svg>',desc:'Cincin hijau neon bercahaya di fotomu'},
  fr2:{n:'Bingkai Emas',price:20000,cls:'fr-gold',obj:'<svg viewBox="0 0 100 100" aria-hidden="true"><g class="o-bob"><path fill="#ffcf33" stroke="#8a5a00" stroke-width="1.8" stroke-linejoin="round" d="M34 22L32 4L42 12L50 1L58 12L68 4L66 22Z"/><circle cx="50" cy="15" r="3" fill="#e8336d"/></g><path class="o-tw" style="animation-delay:-0s" fill="#fff3b0" d="M85 22Q85 30 93 30Q85 30 85 38Q85 30 77 30Q85 30 85 22Z"/><path class="o-tw" style="animation-delay:-0.8s" fill="#fff3b0" d="M15 63Q15 70 22 70Q15 70 15 77Q15 70 8 70Q15 70 15 63Z"/></svg>',desc:'Cincin emas mewah di sekitar avatar'},
  fr3:{n:'Bingkai Pelangi',price:30000,cls:'fr-rb',obj:'<svg viewBox="0 0 100 100" aria-hidden="true"><g class="o-spin slow"><path class="o-tw" style="animation-delay:-0s" fill="#ff3b6b" d="M50 4Q50 12 58 12Q50 12 50 20Q50 12 42 12Q50 12 50 4Z"/><path class="o-tw" style="animation-delay:-0.5s" fill="#22d47a" d="M83 61Q83 69 91 69Q83 69 83 77Q83 69 75 69Q83 69 83 61Z"/><path class="o-tw" style="animation-delay:-1s" fill="#3aa7ff" d="M17 61Q17 69 25 69Q17 69 17 77Q17 69 9 69Q17 69 17 61Z"/></g></svg>',desc:'Cincin warna-warni yang berganti warna'},
  fr4:{n:'Bingkai Denyut',price:5000,cls:'fr-pulse',obj:'<svg viewBox="0 0 100 100" aria-hidden="true"><path class="o-hb" fill="#ff4d7d" stroke="#fff" stroke-width="2" d="M78 92C62 82 62 68 71 68C75 68 77 70 78 73C79 70 81 68 85 68C94 68 94 82 78 92Z"/><circle class="o-rip" cx="50" cy="50" r="35" fill="none" stroke="#4db8ff" stroke-width="2"/></svg>',desc:'Cincin biru yang berdenyut lembut'},
  fr5:{n:'Bingkai Komet',price:45000,cls:'fr-comet',obj:'<svg viewBox="0 0 100 100" aria-hidden="true"><g class="o-spin"><path fill="none" stroke="#46d9ff" stroke-width="3" stroke-linecap="round" opacity=".5" d="M17 36A36 36 0 0 1 50 14"/><path fill="none" stroke="#bff3ff" stroke-width="6" stroke-linecap="round" d="M34 18A36 36 0 0 1 50 14"/><circle cx="51" cy="14" r="8" fill="#fff" stroke="#46d9ff" stroke-width="3"/></g><g class="o-spin back"><circle cx="50" cy="86" r="4" fill="#fff" stroke="#8b7bff" stroke-width="2"/></g><path class="o-tw" style="animation-delay:-0.3s" fill="#bff3ff" d="M86 18Q86 24 92 24Q86 24 86 30Q86 24 80 24Q86 24 86 18Z"/><path class="o-tw" style="animation-delay:-1s" fill="#bff3ff" d="M14 69Q14 74 19 74Q14 74 14 79Q14 74 9 74Q14 74 14 69Z"/></svg>',desc:'Ekor komet berputar mengelilingi foto'},
  fr6:{n:'Bingkai Api',price:65000,cls:'fr-fire',obj:'<svg viewBox="0 0 100 100" aria-hidden="true"><g transform="translate(18 66) rotate(35)"><g class="o-fl" style="animation-delay:-0.00s"><path fill="#ff4d00" d="M0 6C-8 6-9-2-3-9C-3-4 0-4 0-7C0-12 2-14 4-18C4-10 10-7 8 0C7 4 4 6 0 6Z"/><path fill="#ffd23f" d="M0 6C-4 6-5 0 0-6C0-2 5-1 4 2C4 5 2 6 0 6Z"/></g></g><g transform="translate(31 80) rotate(18)"><g class="o-fl" style="animation-delay:-0.13s"><path fill="#ff4d00" d="M0 6C-8 6-9-2-3-9C-3-4 0-4 0-7C0-12 2-14 4-18C4-10 10-7 8 0C7 4 4 6 0 6Z"/><path fill="#ffd23f" d="M0 6C-4 6-5 0 0-6C0-2 5-1 4 2C4 5 2 6 0 6Z"/></g></g><g transform="translate(50 86) rotate(0)"><g class="o-fl" style="animation-delay:-0.26s"><path fill="#ff4d00" d="M0 6C-8 6-9-2-3-9C-3-4 0-4 0-7C0-12 2-14 4-18C4-10 10-7 8 0C7 4 4 6 0 6Z"/><path fill="#ffd23f" d="M0 6C-4 6-5 0 0-6C0-2 5-1 4 2C4 5 2 6 0 6Z"/></g></g><g transform="translate(69 80) rotate(-18)"><g class="o-fl" style="animation-delay:-0.39s"><path fill="#ff4d00" d="M0 6C-8 6-9-2-3-9C-3-4 0-4 0-7C0-12 2-14 4-18C4-10 10-7 8 0C7 4 4 6 0 6Z"/><path fill="#ffd23f" d="M0 6C-4 6-5 0 0-6C0-2 5-1 4 2C4 5 2 6 0 6Z"/></g></g><g transform="translate(82 66) rotate(-35)"><g class="o-fl" style="animation-delay:-0.52s"><path fill="#ff4d00" d="M0 6C-8 6-9-2-3-9C-3-4 0-4 0-7C0-12 2-14 4-18C4-10 10-7 8 0C7 4 4 6 0 6Z"/><path fill="#ffd23f" d="M0 6C-4 6-5 0 0-6C0-2 5-1 4 2C4 5 2 6 0 6Z"/></g></g><circle class="o-rise" style="animation-delay:-0s" cx="20" cy="56" r="2.2" fill="#ffd23f"/><circle class="o-rise" style="animation-delay:-0.5s" cx="80" cy="54" r="2.2" fill="#ffd23f"/><circle class="o-rise" style="animation-delay:-0.9s" cx="30" cy="76" r="2.2" fill="#ffd23f"/><circle class="o-rise" style="animation-delay:-1.3s" cx="72" cy="74" r="2.2" fill="#ffd23f"/></svg>',desc:'Kobaran api yang berputar dan menyala'},
  fr7:{n:'Bingkai Galaksi',price:100000,cls:'fr-galaxy',obj:'<svg viewBox="0 0 100 100" aria-hidden="true"><g class="o-spin slow"><circle cx="50" cy="12" r="8" fill="#ffb84d"/><ellipse cx="50" cy="12" rx="14" ry="4" fill="none" stroke="#ffe7b0" stroke-width="2.5" transform="rotate(-20 50 12)"/><circle cx="50" cy="89" r="4.5" fill="#7fe3ff"/></g><path class="o-tw" style="animation-delay:-0s" fill="#fff" d="M14 14l1.6 4.4 4.4 1.6-4.4 1.6-1.6 4.4-1.6-4.4-4.4-1.6 4.4-1.6z"/><path class="o-tw" style="animation-delay:-0.6s" fill="#fff" d="M87 24l1.6 4.4 4.4 1.6-4.4 1.6-1.6 4.4-1.6-4.4-4.4-1.6 4.4-1.6z"/><path class="o-tw" style="animation-delay:-1.1s" fill="#fff" d="M18 76l1.6 4.4 4.4 1.6-4.4 1.6-1.6 4.4-1.6-4.4-4.4-1.6 4.4-1.6z"/></svg>',desc:'Dua cincin galaksi berputar berlawanan'}
};
const NFX={
  nx1:{n:'Nama Neon',price:10000,cls:'nx-neon',desc:'Namamu menyala hijau neon'},
  nx2:{n:'Nama Emas',price:15000,cls:'nx-gold',desc:'Namamu berwarna emas mengkilap'},
  nx3:{n:'Nama Pelangi',price:25000,cls:'nx-rb',desc:'Namamu bergradasi pelangi bergerak'}
};
const TITLE_ITEM={id:'ttl',n:'Gelar Kustom',price:25000,desc:'Tulisan pendek (maks 20 huruf) di samping namamu'};
const GELAR={
  gl1:{n:'Pengguna RafChat',price:2000,desc:'Label sederhana abu-abu'},
  gl2:{n:'Teman Ngobrol',price:5000,desc:'Hijau segar'},
  gl3:{n:'Anak Gaul',price:10000,desc:'Biru dengan cahaya'},
  gl4:{n:'Bintang RafChat',price:25000,desc:'Ungu berkilau dengan bintang'},
  gl5:{n:'Bos RafChat',price:50000,desc:'Merah jingga bergerak'},
  gl6:{n:'Legenda RafChat',price:80000,desc:'Pelangi bergerak'},
  gl7:{n:'Sultan RafChat',price:150000,desc:'Emas mewah, mahkota, dan kilau'}
};
const STK_PACKS={
  sp1:{n:'Paket Sultan',price:12000,desc:'8 stiker gaya orang kaya',items:[['SULTAN','crown','#ffcf33','#ff8a00'],['ORANG KAYA','bag','#2ecc71','#0b8f55'],['TRAKTIR DONG','noodle','#ff7a59','#d63031'],['CRAZY RICH','gem','#5ac8ff','#3a5bff'],['GASKEUN','rocket','#a66bff','#5b2cf0'],['MANTAP JIWA','fire','#ff9a3d','#e0301e'],['BOS BESAR','boss','#5a6b7d','#1c2733'],['TOP GLOBAL','trophy','#f9d423','#d68a00']]},
  sp2:{n:'Paket Gaul',price:12000,desc:'8 stiker obrolan sehari-hari',items:[['WKWKWK','laugh','#ffd93d','#ff9a00'],['SANTUY','chill','#4cd6a4','#12a37f'],['GABUT','yawn','#8ea2ff','#5b6df0'],['BUCIN','love','#ff6fa8','#e0357a'],['MAGER','sleep','#9aa7b4','#5f6d7a'],['KUY!','yay','#3bf08a','#12b886'],['BAPER','sad','#ffa6c9','#d36bd6'],['GAK PAPA','sweat','#ffb35c','#f26b3a']]}
};
const ITEM_PRICE=Object.assign({},...[FRAMES,NFX,STK_PACKS,GELAR].map(o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,v.price]))),{ttl:TITLE_ITEM.price});
/* Stiker premium: karakter SVG beranimasi (bukan emoji). Dibuat lokal, di-cache, dikirim sebagai penanda 'prem:paket:nomor'. */
const stkCache={};
const STK_SPEC={
  crown:{eyes:'open',mouth:'smile',acc:'crown',fx:'coin'},
  bag:{eyes:'open',mouth:'open',acc:'bag',fx:'coin'},
  noodle:{eyes:'happy',mouth:'open',acc:'noodle',fx:'bub'},
  gem:{eyes:'star',mouth:'open',acc:'gem',fx:'spark'},
  rocket:{eyes:'open',mouth:'open',acc:'rocket',fx:'spark'},
  fire:{eyes:'open',mouth:'smile',acc:'fire',fx:'spark'},
  boss:{eyes:'shades',mouth:'smirk',acc:'tie',fx:'bub'},
  trophy:{eyes:'happy',mouth:'open',acc:'trophy',fx:'spark'},
  laugh:{eyes:'happy',mouth:'laugh',acc:'tears',fx:'bub'},
  chill:{eyes:'closed',mouth:'smile',acc:'cup',fx:'bub'},
  yawn:{eyes:'closed',mouth:'yawn',acc:'zzz',fx:'bub'},
  love:{eyes:'heart',mouth:'smile',acc:'hearts',fx:'bub'},
  sleep:{eyes:'closed',mouth:'flat',acc:'pillow',fx:'bub'},
  yay:{eyes:'happy',mouth:'open',acc:'confetti',fx:'bub'},
  sad:{eyes:'cry',mouth:'sad',acc:'tear',fx:'bub'},
  sweat:{eyes:'open',mouth:'wavy',acc:'sweat',fx:'bub'}
};
function shadeHex(c,p){const n=parseInt(c.slice(1),16),f=v=>Math.max(0,Math.min(255,Math.round(v+(p<0?v:255-v)*p)));return '#'+[f(n>>16),f((n>>8)&255),f(n&255)].map(v=>v.toString(16).padStart(2,'0')).join('')}
const STK_CSS='.pop{transform-origin:120px 225px;animation:pop .85s cubic-bezier(.3,1.25,.5,1) both}'+
'@keyframes pop{0%{transform:translateY(70px) scale(.15,.15);opacity:0}50%{transform:translateY(-16px) scale(1.14,.9);opacity:1}72%{transform:translateY(5px) scale(.95,1.06)}100%{transform:none;opacity:1}}'+
'.bob{transform-origin:120px 225px;animation:bob 2.3s ease-in-out .85s infinite}'+
'@keyframes bob{0%,100%{transform:translateY(0) scale(1,1)}50%{transform:translateY(-6px) scale(1.02,.975)}}'+
'.aL{transform-origin:66px 152px;animation:wvL 1.1s ease-in-out .85s infinite}.aR{transform-origin:174px 152px;animation:wvR 1.1s ease-in-out 1s infinite}'+
'@keyframes wvL{0%,100%{transform:rotate(0)}50%{transform:rotate(-26deg)}}@keyframes wvR{0%,100%{transform:rotate(0)}50%{transform:rotate(26deg)}}'+
'.bl{transform-origin:120px 120px;animation:bl 3.4s ease-in-out 1.2s infinite}@keyframes bl{0%,92%,100%{transform:scaleY(1)}96%{transform:scaleY(.1)}}'+
'.fx{transform-box:fill-box;transform-origin:center;opacity:0;animation:rise 2.8s ease-out infinite}'+
'@keyframes rise{0%{transform:translateY(14px) scale(.3);opacity:0}18%{opacity:1}100%{transform:translateY(-70px) scale(1.05);opacity:0}}'+
'.tw{transform-box:fill-box;transform-origin:center;animation:tw 1.4s ease-in-out infinite}@keyframes tw{0%,100%{transform:scale(.3) rotate(0);opacity:.2}50%{transform:scale(1) rotate(25deg);opacity:1}}'+
'.fl{transform-box:fill-box;transform-origin:center;animation:fl 1.6s ease-in-out .85s infinite}@keyframes fl{0%,100%{transform:translateY(0) rotate(-6deg)}50%{transform:translateY(-6px) rotate(6deg)}}'+
'.fk{transform-box:fill-box;transform-origin:50% 100%;animation:fk .5s ease-in-out infinite}@keyframes fk{0%,100%{transform:scale(1,1)}50%{transform:scale(1.1,.92) skewX(3deg)}}'+
'.dr{transform-box:fill-box;transform-origin:center;animation:dr 1.6s ease-in infinite}@keyframes dr{0%{transform:translateY(-4px) scale(.6);opacity:0}25%{opacity:1}100%{transform:translateY(34px) scale(1);opacity:0}}'+
'.cf{transform-box:fill-box;transform-origin:center;animation:cf 2s ease-in infinite}@keyframes cf{0%{transform:translateY(-30px) rotate(0);opacity:0}15%{opacity:1}100%{transform:translateY(150px) rotate(420deg);opacity:0}}'+
'.sm{animation:sm 1.8s ease-in-out infinite}@keyframes sm{0%,100%{opacity:.25}50%{opacity:.9}}';
function stkEyes(k,d){
  const dk='#1b1b2f',e={
    open:'<g class="bl"><circle cx="98" cy="118" r="17" fill="#fff"/><circle cx="142" cy="118" r="17" fill="#fff"/><circle cx="101" cy="120" r="8.5" fill="'+dk+'"/><circle cx="139" cy="120" r="8.5" fill="'+dk+'"/><circle cx="104" cy="116" r="3" fill="#fff"/><circle cx="142" cy="116" r="3" fill="#fff"/></g>',
    happy:'<path d="M82 124q16-26 32 0M126 124q16-26 32 0" fill="none" stroke="'+dk+'" stroke-width="7" stroke-linecap="round"/>',
    closed:'<path d="M82 116q16 16 32 0M126 116q16 16 32 0" fill="none" stroke="'+dk+'" stroke-width="7" stroke-linecap="round"/>',
    heart:'<g class="tw"><path d="M98 132C74 116 80 100 92 102C96 103 98 106 98 109C98 106 100 103 104 102C116 100 122 116 98 132Z" fill="#ff3b6b" stroke="#b81d45" stroke-width="2.5" stroke-linejoin="round"/></g><g class="tw" style="animation-delay:.3s"><path d="M142 132C118 116 124 100 136 102C140 103 142 106 142 109C142 106 144 103 148 102C160 100 166 116 142 132Z" fill="#ff3b6b" stroke="#b81d45" stroke-width="2.5" stroke-linejoin="round"/></g>',
    star:'<g class="tw"><path d="M98 98L103 113L118 118L103 123L98 138L93 123L78 118L93 113Z" fill="#ffe45e" stroke="#e0a800" stroke-width="2.5" stroke-linejoin="round"/></g><g class="tw" style="animation-delay:.4s"><path d="M142 98L147 113L162 118L147 123L142 138L137 123L122 118L137 113Z" fill="#ffe45e" stroke="#e0a800" stroke-width="2.5" stroke-linejoin="round"/></g>',
    cry:'<circle cx="98" cy="118" r="19" fill="#fff"/><circle cx="142" cy="118" r="19" fill="#fff"/><circle cx="98" cy="122" r="12" fill="'+dk+'"/><circle cx="142" cy="122" r="12" fill="'+dk+'"/><circle cx="93" cy="116" r="4.5" fill="#fff"/><circle cx="137" cy="116" r="4.5" fill="#fff"/><circle cx="103" cy="127" r="2.5" fill="#fff"/><circle cx="147" cy="127" r="2.5" fill="#fff"/><path d="M80 98q12-8 24-2M136 96q12-6 24 2" fill="none" stroke="'+dk+'" stroke-width="5" stroke-linecap="round"/>',
    shades:'<rect x="78" y="105" width="38" height="27" rx="11" fill="#0e1117"/><rect x="124" y="105" width="38" height="27" rx="11" fill="#0e1117"/><path d="M116 112h8" stroke="#0e1117" stroke-width="5"/><path d="M85 112l9-3M131 112l9-3" stroke="#fff" stroke-opacity=".6" stroke-width="3" stroke-linecap="round"/>'
  };
  return e[k]||e.open;
}
function stkMouth(k){
  const dk='#3a1020',m={
    smile:'<path d="M102 146q18 20 36 0" fill="none" stroke="'+dk+'" stroke-width="6" stroke-linecap="round"/>',
    open:'<path d="M102 142q18 36 36 0z" fill="'+dk+'"/><path d="M110 157q10 9 20 0q-10-7-20 0z" fill="#ff7a8a"/>',
    laugh:'<path d="M96 140q24 46 48 0z" fill="'+dk+'"/><path d="M107 160q13 11 26 0q-13-9-26 0z" fill="#ff7a8a"/><path d="M100 141h40" stroke="#fff" stroke-width="5" stroke-linecap="round"/>',
    smirk:'<path d="M104 150q16 10 34-6" fill="none" stroke="'+dk+'" stroke-width="6" stroke-linecap="round"/>',
    yawn:'<ellipse cx="120" cy="156" rx="13" ry="17" fill="'+dk+'"/><ellipse cx="120" cy="164" rx="8" ry="6" fill="#ff7a8a"/>',
    flat:'<path d="M108 154h24" stroke="'+dk+'" stroke-width="6" stroke-linecap="round"/>',
    sad:'<path d="M104 160q16-16 32 0" fill="none" stroke="'+dk+'" stroke-width="6" stroke-linecap="round"/>',
    wavy:'<path d="M100 154q6-9 13 0t13 0t13 0" fill="none" stroke="'+dk+'" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'
  };
  return m[k]||m.smile;
}
/* Benda yang dipegang tangan kanan (digambar di sekitar titik 0,0) */
const STK_HOLD={
  bag:'<path d="M-18 24Q-32-2-14-12L-10-22H10L14-12Q32-2 18 24Z" fill="#2ecc71" stroke="#0b6b3f" stroke-width="3" stroke-linejoin="round"/><path d="M-12-22Q0-32 12-22" fill="none" stroke="#0b6b3f" stroke-width="3.5" stroke-linecap="round"/><text y="14" text-anchor="middle" font-size="27" font-weight="900" fill="#fff" font-family="Arial,Helvetica,sans-serif">$</text>',
  noodle:'<path d="M-9-30L8 6M-2-32L15 4" stroke="#8a5a2b" stroke-width="3.5" stroke-linecap="round"/><path d="M-28 0H28Q28 28 0 30Q-28 28-28 0Z" fill="#ff7a59" stroke="#a83a1e" stroke-width="3" stroke-linejoin="round"/><path d="M-23 0q4.5-11 9 0q4.5-11 9 0q4.5-11 9 0q4.5-11 9 0q4.5-11 9 0" fill="none" stroke="#ffe08a" stroke-width="4.5" stroke-linecap="round"/><path class="sm" d="M-12-12q-5-7 0-14M2-14q-5-7 0-14" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="3" stroke-linecap="round"/>',
  gem:'<path d="M-26-6L-13-24H13L26-6L0 28Z" fill="#5ac8ff" stroke="#1f6fd1" stroke-width="3" stroke-linejoin="round"/><path d="M-26-6H26M-13-24L-6-6L0 28L6-6L13-24M-6-6H6" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="2"/>',
  rocket:'<g transform="rotate(32)"><path class="fk" d="M-7 16Q0 42 7 16Z" fill="#ffb800"/><path d="M0-32Q16-16 13 16H-13Q-16-16 0-32Z" fill="#f4f6fb" stroke="#5b2cf0" stroke-width="3" stroke-linejoin="round"/><circle cy="-6" r="6.5" fill="#5ac8ff" stroke="#5b2cf0" stroke-width="2.5"/><path d="M-13 6L-24 24L-13 19ZM13 6L24 24L13 19Z" fill="#ff5a5a" stroke="#b02a2a" stroke-width="2" stroke-linejoin="round"/></g>',
  trophy:'<path d="M-15-24H15V-8Q15 8 0 10Q-15 8-15-8Z" fill="#ffd23f" stroke="#b8860b" stroke-width="3" stroke-linejoin="round"/><path d="M-15-19H-26Q-26-3-13-1M15-19H26Q26-3 13-1" fill="none" stroke="#b8860b" stroke-width="3" stroke-linecap="round"/><rect x="-4" y="10" width="8" height="10" fill="#e0a800"/><rect x="-15" y="20" width="30" height="8" rx="3" fill="#b8860b"/><path d="M-8-18v14" stroke="#fff" stroke-opacity=".6" stroke-width="3" stroke-linecap="round"/>',
  cup:'<path d="M-18-10H18L14 22Q0 28-14 22Z" fill="#fff" stroke="#7a4a2a" stroke-width="3" stroke-linejoin="round"/><path d="M-15 2H15L13 20Q0 25-13 20Z" fill="#9b6b43"/><path d="M18-4Q34-4 30 10Q27 18 15 17" fill="none" stroke="#7a4a2a" stroke-width="3.5" stroke-linecap="round"/><path class="sm" d="M-8-16q-5-7 0-14M4-16q-5-7 0-14" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="3" stroke-linecap="round"/>'
};
function stkAcc(a,c1,d1){
  const heart=(x,y,s,c,dl)=>'<g class="fx" style="animation-delay:'+dl+'s"><path transform="translate('+x+' '+y+') scale('+s+')" d="M0 12C-20-2-14-18-4-16C0-15 0-12 0-10C0-12 2-15 6-16C16-18 22-2 0 12Z" fill="'+c+'" stroke="#b81d45" stroke-width="2" stroke-linejoin="round"/></g>';
  switch(a){
    case 'crown':return '<g transform="translate(120 84)"><path d="M-30-2L-24-36L-11-19L0-42L11-19L24-36L30-2Z" fill="#ffd23f" stroke="#b8860b" stroke-width="3.5" stroke-linejoin="round"/><rect x="-30" y="-6" width="60" height="9" rx="3" fill="#e8ac00" stroke="#b8860b" stroke-width="3"/><circle cx="-24" cy="-38" r="4.5" fill="#ff4d6d"/><circle cx="0" cy="-44" r="5" fill="#4dd2ff"/><circle cx="24" cy="-38" r="4.5" fill="#ff4d6d"/></g>';
    case 'fire':return '<g class="fk" transform="translate(120 84)"><path d="M0-52Q34-22 20 0H-20Q-34-24 0-52Z" fill="#ff7a1a" stroke="#c9400a" stroke-width="3" stroke-linejoin="round"/><path d="M0-30Q18-14 11 0H-11Q-18-14 0-30Z" fill="#ffd23f"/></g>';
    case 'tie':return '<path d="M111 166H129L125 175L131 200H109L115 175Z" fill="#d63031" stroke="#8f1d1d" stroke-width="2.5" stroke-linejoin="round"/>';
    case 'tears':return '<g class="dr"><path d="M70 128q-14 6-18-8q10-3 18 8z" fill="#5ac8ff" stroke="#1f6fd1" stroke-width="2"/></g><g class="dr" style="animation-delay:.5s"><path d="M170 128q14 6 18-8q-10-3-18 8z" fill="#5ac8ff" stroke="#1f6fd1" stroke-width="2"/></g>';
    case 'zzz':return '<g class="fx" style="animation-duration:2.4s"><text x="168" y="84" font-size="30" font-weight="900" fill="#fff" stroke="#5b6df0" stroke-width="3" paint-order="stroke" font-family="Arial,Helvetica,sans-serif">Z</text></g><g class="fx" style="animation-duration:2.4s;animation-delay:.8s"><text x="188" y="62" font-size="22" font-weight="900" fill="#fff" stroke="#5b6df0" stroke-width="3" paint-order="stroke" font-family="Arial,Helvetica,sans-serif">z</text></g>';
    case 'hearts':return heart(176,100,.9,'#ff5c8a',0)+heart(58,96,.7,'#ff8fb0',.9)+heart(190,60,.6,'#ff3b6b',1.7);
    case 'pillow':return '<rect x="34" y="172" width="62" height="34" rx="15" fill="#fff" stroke="#c9cdd8" stroke-width="3" transform="rotate(-8 65 189)"/><path d="M50 184q15-6 32 2" fill="none" stroke="#dfe3ee" stroke-width="3" stroke-linecap="round" transform="rotate(-8 65 189)"/><g class="fx" style="animation-duration:2.6s"><text x="170" y="84" font-size="28" font-weight="900" fill="#fff" stroke="#5b6df0" stroke-width="3" paint-order="stroke" font-family="Arial,Helvetica,sans-serif">Z</text></g>';
    case 'confetti':{let s='';const cl=['#ff4d6d','#ffd23f','#4dd2ff','#7dff8a','#c58bff'];for(let i=0;i<11;i++){s+='<rect class="cf" x="'+(30+i*18)+'" y="22" width="9" height="14" rx="2" fill="'+cl[i%5]+'" style="animation-delay:'+(i*.17).toFixed(2)+'s"/>'}return s}
    case 'tear':return '<g class="dr"><path d="M88 138q-9 15 0 20q9-5 0-20z" fill="#6ec3ff" stroke="#2a7fc1" stroke-width="2"/></g>';
    case 'sweat':return '<g class="dr" style="animation-duration:2.2s"><path d="M160 90q-11 15 0 22q11-7 0-22z" fill="#6ec3ff" stroke="#2a7fc1" stroke-width="2"/></g>';
    default:return '';
  }
}
function stkFx(f){
  const P=[[34,126,13,0,3],[24,176,8,.7,2.6],[46,76,9,1.3,3.2],[208,66,12,.4,2.9],[216,172,9,1.1,2.7],[196,34,7,1.8,3]];let s='';
  P.forEach(([x,y,r,dl,du])=>{
    const st='animation-delay:'+(dl+.3)+'s;animation-duration:'+du+'s';
    if(f==='coin')s+='<g class="fx" style="'+st+'"><circle cx="'+x+'" cy="'+y+'" r="'+(r+2)+'" fill="#ffd23f" stroke="#b8860b" stroke-width="2.5"/><circle cx="'+x+'" cy="'+y+'" r="'+(r-3)+'" fill="none" stroke="#e0a800" stroke-width="2"/></g>';
    else if(f==='spark')s+='<g class="tw" style="animation-delay:'+dl+'s"><path d="M'+x+' '+(y-r-3)+'L'+(x+r*.3)+' '+(y-r*.3)+'L'+(x+r+3)+' '+y+'L'+(x+r*.3)+' '+(y+r*.3)+'L'+x+' '+(y+r+3)+'L'+(x-r*.3)+' '+(y+r*.3)+'L'+(x-r-3)+' '+y+'L'+(x-r*.3)+' '+(y-r*.3)+'Z" fill="#fff" stroke="#ffe45e" stroke-width="2.5" stroke-linejoin="round"/></g>';
    else s+='<g class="fx" style="'+st+'"><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#7fd0ff" stroke="#2b8fd6" stroke-width="2.5"/><ellipse cx="'+(x-r*.35)+'" cy="'+(y-r*.4)+'" rx="'+(r*.3)+'" ry="'+(r*.22)+'" fill="#fff" transform="rotate(-35 '+(x-r*.35)+' '+(y-r*.4)+')"/></g>';
  });
  return s;
}
function charSvg(t,k,c1,c2,stat){
  const s=STK_SPEC[k]||STK_SPEC.crown,dk=shadeHex(c2,-.35),hold=STK_HOLD[s.acc],esc=String(t).replace(/[&<>"]/g,'');
  const fs=Math.max(15,Math.min(30,Math.floor(186/(esc.length*.64))));
  const armL='<g class="aL"><path d="M68 152Q34 156 28 128" fill="none" stroke="'+dk+'" stroke-width="22" stroke-linecap="round"/><path d="M68 152Q34 156 28 128" fill="none" stroke="'+c1+'" stroke-width="16" stroke-linecap="round"/></g>';
  const armR=hold
    ?'<path d="M172 152Q206 152 210 120" fill="none" stroke="'+dk+'" stroke-width="22" stroke-linecap="round"/><path d="M172 152Q206 152 210 120" fill="none" stroke="'+c1+'" stroke-width="16" stroke-linecap="round"/><g class="fl"><g transform="translate(210 92)">'+hold+'</g></g><circle cx="210" cy="120" r="10" fill="'+c1+'" stroke="'+dk+'" stroke-width="3"/>'
    :'<g class="aR"><path d="M172 152Q206 156 212 128" fill="none" stroke="'+dk+'" stroke-width="22" stroke-linecap="round"/><path d="M172 152Q206 156 212 128" fill="none" stroke="'+c1+'" stroke-width="16" stroke-linecap="round"/></g>';
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240"><defs><linearGradient id="b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+c1+'"/><stop offset="1" stop-color="'+c2+'"/></linearGradient></defs><style>'+(stat?'.fx{opacity:.9}.sm{opacity:.8}':STK_CSS)+'</style>'+
    stkFx(s.fx)+
    '<g class="pop"><g class="bob">'+
    '<ellipse cx="120" cy="214" rx="70" ry="9" fill="#000" fill-opacity=".18"/>'+
    armL+
    '<path d="M56 208C40 150 54 80 120 80C186 80 200 150 184 208Z" fill="url(#b)" stroke="'+dk+'" stroke-width="5" stroke-linejoin="round"/>'+
    '<ellipse cx="96" cy="100" rx="22" ry="11" fill="#fff" fill-opacity=".28" transform="rotate(-24 96 100)"/>'+
    '<ellipse cx="120" cy="186" rx="40" ry="16" fill="#fff" fill-opacity=".16"/>'+
    stkEyes(s.eyes)+stkMouth(s.mouth)+armR+stkAcc(s.acc,c1,dk)+
    '<rect x="26" y="196" width="188" height="38" rx="19" fill="#000" fill-opacity=".5"/>'+
    '<text x="120" y="'+(215+fs*.36).toFixed(1)+'" text-anchor="middle" font-size="'+fs+'" font-weight="900" fill="#fff" stroke="#000" stroke-opacity=".4" stroke-width="4" paint-order="stroke" stroke-linejoin="round" font-family="system-ui,-apple-system,\'Segoe UI\',Roboto,Arial,sans-serif">'+esc+'</text>'+
    '</g></g></svg>';
}
function premStkS(pid,i){const k='s'+pid+i;if(!stkCache[k]){const it=STK_PACKS[pid]&&STK_PACKS[pid].items[i];if(!it)return '';stkCache[k]='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(charSvg(it[0],it[1],it[2],it[3],true))}return stkCache[k]}
function premStk(pid,i){const k=pid+i;if(!stkCache[k]){const it=STK_PACKS[pid]&&STK_PACKS[pid].items[i];if(!it)return '';stkCache[k]='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(charSvg.apply(null,it))}return stkCache[k]}
function premMark(pid,i){return 'prem:'+pid+':'+i}
function premParse(u){const m=typeof u==='string'&&/^prem:(sp\d):(\d)$/.exec(u);return m&&STK_PACKS[m[1]]&&STK_PACKS[m[1]].items[+m[2]]?[m[1],+m[2]]:null}
const SHOP_ITEMS=[
  {id:'vip-w',plan:'w',title:'VIP Member Mingguan',desc:'Badge VIP selama 7 hari',price:10000,days:7,img:'data:image/jpeg;base64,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'},
  {id:'vip-m',plan:'m',title:'VIP Member Bulanan',desc:'Badge VIP selama 30 hari',price:50000,days:30,img:'data:image/jpeg;base64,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'}
];
function rcf(n){return Number(n||0).toLocaleString(LOC())}
function newRid(){const a=new Uint32Array(1);crypto.getRandomValues(a);return String(10000000+a[0]%90000000)}
let acctBusy=false,acctDone=false,acctWarn=false;
/* Pengguna baru (dan lama yang belum punya) otomatis dapat ID 8 digit unik + 5.000 RC.
   ID diklaim lewat dokumen rids/{id}; kalau bentrok, dicoba lagi dengan ID lain. */
async function ensureAcct(){
  if(!me||!db||acctBusy||acctDone||(me.rid&&me.rc!=null))return;
  acctBusy=true;let last=null;
  for(let i=0;i<6;i++){
    try{
      const b=db.batch(),d={};
      if(!me.rid){const rid=newRid();b.set(db.doc('rids/'+rid),{uid,at:Date.now()});d.rid=rid}
      if(me.rc==null)d.rc=RC_START;
      b.set(db.doc('users/'+uid),d,{merge:true});
      await b.commit();acctDone=true;last=null;break;
    }catch(e){last=e;if(e&&e.code&&e.code!=='permission-denied'&&e.code!=='already-exists')break}
  }
  acctBusy=false;
  if(last){acctDone=true;console.error('ensureAcct',last);if(!acctWarn){acctWarn=true;toast(last.code==='permission-denied'?'Shop belum aktif: publish firestore.rules terbaru dulu':'Gagal menyiapkan akun Shop')}}
}
function shopLogo(sz){
  const d=h('span','shlogo');
  d.innerHTML='<svg viewBox="0 0 64 64" width="'+sz+'" height="'+sz+'" aria-hidden="true"><defs><linearGradient id="shg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5cf2a0"/><stop offset="1" stop-color="#0ea5a0"/></linearGradient><linearGradient id="shc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe36e"/><stop offset="1" stop-color="#ff9a00"/></linearGradient></defs><rect width="64" height="64" rx="18" fill="url(#shg)"/><path d="M13 26 16.5 16h31L51 26Z" fill="#fff"/><path d="M13 26a6.33 6.33 0 0 0 12.67 0 6.33 6.33 0 0 0 12.66 0 6.33 6.33 0 0 0 12.67 0Z" fill="#fff" fill-opacity=".82"/><rect x="17" y="31" width="30" height="17" rx="2.5" fill="#fff" fill-opacity=".95"/><rect x="27.5" y="36" width="9" height="12" rx="1.5" fill="#12b886"/><circle cx="50" cy="48" r="9" fill="url(#shc)" stroke="#fff" stroke-width="2"/><circle cx="50" cy="48" r="4.6" fill="none" stroke="#a45f00" stroke-opacity=".55" stroke-width="1.4"/></svg>';
  return d;
}
function vipLine(){
  if(!me)return '';
  if(me.role==='owner')return 'Akun Verified · semua badge aktif';
  if(me.vip)return 'Kamu member VIP permanen';
  if(vipOn(me)){const left=Math.max(1,Math.ceil((me.vipUntil-Date.now())/864e5));return 'VIP aktif sampai '+new Date(me.vipUntil).toLocaleDateString(LOC(),{day:'numeric',month:'long',year:'numeric'})+' · sisa '+left+' hari'}
  return 'Kamu belum jadi member VIP';
}
/* ===== Check-in harian + kode promo =====
   Hadiah naik tiap hari berturut-turut (siklus 7 hari). Hari ke-7 juga memberi 1 kode promo (+1.500 RC) yang bisa
   diskon PROMO_PCT% untuk 1x pembelian di Shop (item apa pun), bisa dipakai siapa saja satu kali. Nilai di sini HARUS sama dengan
   firestore.rules (ciReward, pct == 35 dan faktor 65 = 100 - PROMO_PCT). Hari memakai WIB (UTC+7). */
const CI_REWARDS=[200,300,400,500,600,800,1500],PROMO_PCT=35;
function promoPrice(p){return Math.round(p*(100-PROMO_PCT)/100)}
function ciDay(){return Math.floor((Date.now()+252e5)/864e5)}
function ciState(){
  const d=ciDay(),last=(me&&me.ci)||0,s=(me&&me.cis)||0,done=last===d;
  return{d,done,cur:done?s:(last===d-1&&s<7?s:0),next:done?0:(last===d-1?(s%7)+1:1)};
}
function newPromo(){
  const A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',b=new Uint8Array(8);crypto.getRandomValues(b);
  const c=Array.from(b,x=>A[x%A.length]).join('');return 'PROMO-'+c.slice(0,4)+'-'+c.slice(4)
}
async function doCheckin(){
  const d=ciDay(),ref=db.doc('users/'+uid);let res=null;
  await db.runTransaction(async t=>{
    const sn=await t.get(ref),x=sn.data()||{};
    if(typeof x.rc!=='number')throw new Error('Saldo belum siap, coba lagi sebentar');
    const last=x.ci||0;if(last>=d)throw new Error('Kamu sudah check-in hari ini');
    const st=last===d-1?((x.cis||0)%7)+1:1,amt=CI_REWARDS[st-1],u={rc:x.rc+amt,ci:d,cis:st};let code='';
    if(st===7){code=newPromo();u.promoCode=code;t.set(db.doc('promos/'+code),{by:uid,pct:PROMO_PCT,usedBy:'',ts:Date.now()})}
    t.update(ref,u);res={st,amt,code};
  });
  return res;
}
async function checkPromo(raw){
  const code=String(raw||'').trim().toUpperCase().replace(/[^A-Z0-9-]/g,'');
  if(!/^PROMO-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(code))throw new Error('Format kode salah, contoh: PROMO-AB12-CD34');
  const ps=await db.doc('promos/'+code).get();
  if(!ps.exists)throw new Error('Kode promo tidak ditemukan');
  if(ps.data().usedBy)throw new Error('Kode promo ini sudah dipakai');
  return code;
}
function ciErr(e){return e.code==='permission-denied'?'Ditolak. Cek jam perangkat (harus sesuai WIB) dan pastikan firestore.rules terbaru sudah dipublish':(e.message||'Gagal')}
function promoGot(code){
  if(document.querySelector('.sheet'))return;
  const o=h('div','sheet'),box=h('div','sc ctr'),cp=h('button','btn','Salin kode'),ok=h('button','mini ghost','Tutup');
  cp.onclick=()=>copyText(code,'Kode promo disalin');ok.onclick=()=>o.remove();ok.style.alignSelf='center';
  const cd=h('div','pcode',code);
  box.append(h('h2',null,'Kamu dapat kode promo!'),h('div','tm shc','Diskon '+PROMO_PCT+'% untuk 1x pembelian item apa pun di Shop. Masukkan kode ini di kolom Kode promo di halaman Shop. Bisa juga kamu kasih ke teman.'),cd,cp,ok);
  o.onclick=e=>{if(e.target===o)o.remove()};o.append(box);document.body.append(o);
}
function ciCard(){
  const c=h('div','cic'),st=ciState(),hd=h('div','cih'),ht=h('div');
  ht.append(h('b',null,'Check-in harian'),h('span',null,st.done?'Sudah check-in hari ini. Kembali besok ya':(st.next>1?'Hari ke-'+st.next+' berturut-turut':'Check-in tiap hari, hadiah makin besar')));
  hd.append(ht);c.append(hd);
  const g=h('div','cig');
  CI_REWARDS.forEach((r,i)=>{
    const n=i+1,t=h('div','cid'+(n<=st.cur?' done':'')+(n===st.next?' now':'')+(n===7?' big':''));
    t.append(h('i',null,'Hari '+n),h('b',null,n<=st.cur?'OK':'+'+rcf(r)));if(n===7)t.append(h('em',null,'+ Diskon '+PROMO_PCT+'%'));g.append(t);
  });
  c.append(g);
  const b=h('button','btn cib',st.done?'Sudah check-in':'Check-in sekarang · +'+rcf(CI_REWARDS[st.next-1])+' RC');
  b.disabled=st.done||!(me&&me.rc!=null);
  b.onclick=async()=>{b.disabled=true;
    try{const r=await doCheckin();toast('Check-in berhasil! +'+rcf(r.amt)+' RC');if(r.code)promoGot(r.code)}
    catch(e){toast(ciErr(e));b.disabled=false}};
  c.append(b);
  c.append(h('div','tm cit','Hari ke-7 dapat kode promo diskon '+PROMO_PCT+'%. Masukkan kodenya di kolom Kode promo di halaman Shop, harga langsung terpotong.'));
  const row=h('div','cip');
  if(me&&me.promoCode){const mc=h('button','mini ghost',me.promoCode+' · salin');mc.onclick=()=>copyText(me.promoCode,'Kode promo disalin');row.append(mc)}
  c.append(row);return c;
}
let shopPromo='',shopPromoDraft='';
function promoBox(){
  const c=h('div','cic'),row=h('div','cip'),inp=h('input','fld'),b=h('button','mini go',shopPromo?'Lepas':'Pakai'),msg=h('div','tm cit');
  c.append(h('b',null,'Kode promo'));
  inp.placeholder='PROMO-XXXX-XXXX';inp.maxLength=20;inp.autocapitalize='characters';inp.autocomplete='off';inp.style.flex='1';inp.style.minWidth='0';
  inp.value=shopPromo||shopPromoDraft;inp.disabled=!!shopPromo;
  inp.oninput=()=>{shopPromoDraft=inp.value};
  msg.textContent=shopPromo?'Diskon '+PROMO_PCT+'% terpasang. Harga di bawah sudah termasuk diskon. Kode hangus setelah dipakai.':'Punya kode promo? Masukkan di sini, harga semua item langsung turun '+PROMO_PCT+'%.';
  if(shopPromo)msg.classList.add('pok');
  b.onclick=async()=>{
    if(shopPromo){shopPromo='';shopPromoDraft='';fillBody();return}
    b.disabled=true;msg.classList.remove('pok');msg.textContent='Memeriksa kode…';
    try{shopPromo=await checkPromo(inp.value);shopPromoDraft='';toast('Kode promo terpasang: diskon '+PROMO_PCT+'%');fillBody()}
    catch(e){msg.textContent=ciErr(e);b.disabled=false}};
  inp.onkeydown=e=>{if(e.key==='Enter'&&!shopPromo)b.click()};
  row.append(inp,b);row.style.flexWrap='nowrap';c.append(row,msg);return c;
}
function priceTag(p){
  const e=h('span','ptag');
  if(shopPromo){const o=h('s',null,rcf(p)+' RC'),n=h('b',null,rcf(promoPrice(p))+' RC');e.append(o,n)}
  else e.append(h('b',null,rcf(p)+' RC'));
  return e;
}
let shopCat='vip';
/* ===== Isi koin: transfer DANA + bukti, lalu di-ACC Owner/Admin ===== */
const QRIS_IMG='img/qris.jpg',DANA_NO='6283891486330',TOP_ST={pending:'Menunggu ACC',approved:'Disetujui',rejected:'Ditolak'};
/* Daftar harga [koin, rupiah]. HARUS sama dengan packOk() di firestore.rules. */
const RC_PACKS=[[10000,500],[20000,1000],[50000,3000],[100000,5000],[1000000,30000]];
function topShell(title){
  const o=h('div','sheet'),box=h('div','sc');box.style.cssText='max-height:85vh;overflow-y:auto';
  box.append(h('h2',null,title));o.onclick=e=>{if(e.target===o)o.remove()};o.append(box);document.body.append(o);return{o,box};
}
function proofData(file){
  return new Promise((res,rej)=>{
    const url=URL.createObjectURL(file),im=new Image();
    im.onerror=()=>{URL.revokeObjectURL(url);rej(new Error('File bukan gambar yang bisa dibaca'))};
    im.onload=()=>{
      URL.revokeObjectURL(url);let max=1200,q=.8,out='';
      do{const k=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);out=c.toDataURL('image/jpeg',q);max*=.85;q-=.06}while(out.length>390000&&q>.3);
      out.length<400000?res(out):rej(new Error('Gambar terlalu besar'));
    };
    im.src=url;
  });
}
function topRow(d){
  const c=h('div','cic');
  c.append(h('b',null,rcf(d.coins)+' RC · Rp'+rcf(d.price)),h('div','tm',d.method+' · '+new Date(d.ts).toLocaleString(LOC())),h('b',null,'Bukti pembayaran'));
  if(safeUrl(d.proof)){
    const im=h('img');im.src=d.proof;im.alt='Foto bukti pembayaran';
    im.style.cssText='width:100%;max-height:320px;object-fit:contain;cursor:zoom-in;border-radius:12px;background:#000';
    im.onclick=()=>zoom(d.proof);c.append(im,h('div','tm','Ketuk foto untuk memperbesar'));
  }else c.append(h('div','err','Foto bukti tidak bisa ditampilkan'));
  return c;
}
let coinSid=0;
function coinSvg(sz){
  const id='cg'+(++coinSid);
  return '<svg width="'+sz+'" height="'+sz+'" viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="'+id+'" x1="8" y1="4" x2="40" y2="44"><stop offset="0" stop-color="#ffe88a"/><stop offset=".55" stop-color="#ffb81f"/><stop offset="1" stop-color="#e07a00"/></linearGradient></defs><circle cx="24" cy="24" r="21" fill="url(#'+id+')"/><circle cx="24" cy="24" r="16" fill="none" stroke="rgba(255,255,255,.65)" stroke-width="2"/><path d="M18 33V15h8.2c3.3 0 5.3 1.9 5.3 4.7 0 2.5-1.6 4.2-4 4.6L32 33h-3.6l-4.3-8.2H21.4V33z M21.4 21.9h4.5c1.4 0 2.2-.8 2.2-2s-.8-2-2.2-2h-4.5z" fill="#fff" fill-opacity=".95" fill-rule="evenodd"/><ellipse cx="17" cy="11" rx="9" ry="4" fill="rgba(255,255,255,.35)" transform="rotate(-24 17 11)"/></svg>';
}
function topupSheet(){
  if(document.querySelector('.sheet'))return;
  const{o,box}=topShell('Isi koin');o.classList.add('lgx');box.classList.add('lgx');
  const hero=h('div','cnh');hero.innerHTML=coinSvg(56);hero.append(h('div','tm','Pilih paket, bayar lewat QRIS atau DANA, lalu kirim bukti. Owner akan meng-ACC.'));
  const grid=h('div','cpk'),met=h('div','cdn'),no=h('div','cip'),cp=h('button','mini ghost','Salin');
  let sel=0;const cards=[],nom=h('b',null,'Rp'+rcf(RC_PACKS[0][1]));
  RC_PACKS.forEach(([rc,rp],i)=>{
    const c=h('button','cpc'+(i===0?' on':''));c.type='button';
    const ic=h('span','cpi');ic.innerHTML=coinSvg(28);
    c.append(ic,h('b',null,rcf(rc)+' RC'),h('span','tm','Rp'+rcf(rp)));
    c.onclick=()=>{sel=i;nom.textContent='Rp'+rcf(rp);cards.forEach((x,j)=>x.classList.toggle('on',j===i))};
    cards.push(c);grid.append(c);
  });
  const qr=h('div','qrs'),qim=h('img'),qn=h('div','qrn'),dq=h('a','btn','Unduh QR');
  qim.src=QRIS_IMG;qim.alt='Kode QRIS pembayaran koin';
  qn.append(h('span',null,'Ketik nominal'),nom);
  dq.href=QRIS_IMG;dq.download='QRIS-RafChat.jpg';
  qr.append(qim,qn,h('div','tm','Scan dari HP lain, atau unduh lalu pilih dari galeri di aplikasi pembayaran. Penerima: R2kha laundry, Service.'),dq);
  met.append(h('div','tm','Bayar pakai QRIS'),qr,h('div','tm','Atau transfer ke DANA'));
  no.append(h('b',null,DANA_NO),cp);cp.onclick=()=>copyText(DANA_NO,'Nomor DANA disalin');
  const fi=h('input'),pick=h('button','cdrop','Ketuk untuk melampirkan SS bukti transfer'),prev=h('img'),kirim=h('button','btn','Kirim'),err=h('div','err'),hist=h('div','chs');
  fi.type='file';fi.accept='image/*';fi.hidden=true;prev.hidden=true;prev.style.cssText='max-width:100%;max-height:160px;align-self:center;border-radius:14px';
  let proof='';pick.type='button';pick.onclick=()=>fi.click();
  fi.onchange=async()=>{const f=fi.files[0];fi.value='';if(!f)return;err.textContent='';try{proof=await proofData(f);prev.src=proof;prev.hidden=false;pick.textContent='Ganti SS bukti'}catch(e){err.textContent=e.message}};
  const load=()=>db.collection('topups').where('uid','==',uid).get().then(q=>{
    hist.textContent='';
    q.docs.map(x=>x.data()).sort((a,b)=>b.ts-a.ts).slice(0,5).forEach(d=>hist.append(h('div','tm',rcf(d.coins)+' RC · Rp'+rcf(d.price)+' · '+(TOP_ST[d.status]||d.status))));
  }).catch(()=>{});
  kirim.onclick=async()=>{
    const[coins,price]=RC_PACKS[sel];
    if(!proof){err.textContent='Pilih SS bukti transfer dulu';return}
    kirim.disabled=true;err.textContent='';
    try{
      await db.collection('topups').add({uid,coins,price,method:'DANA',proof,status:'pending',ts:Date.now()});
      proof='';prev.hidden=true;pick.textContent='Ketuk untuk melampirkan SS bukti transfer';err.textContent='Terkirim ✓ Menunggu ACC';load();
    }catch(e){err.textContent='Gagal mengirim: '+(e.code||e.message)}
    kirim.disabled=false;
  };
  box.append(hero,h('div','tm','Pilih paket koin'),grid,h('div','tm','RC adalah koin virtual, hanya untuk di dalam aplikasi dan tidak bisa diuangkan.'),met,no,pick,fi,prev,kirim,err,hist);load();
}
/* Panel: Owner (ACC koin, kick, tinjauan ban; boleh ACC permintaannya sendiri) dan Admin Pro (ACC koin orang lain, serta memantau pengajuan kick miliknya). ACC kick dan tinjauan khusus Owner. Samakan dengan isApprover() dan isCoinApprover() di firestore.rules. */
function canAcc(){return isOwnerMe()}
function canPanel(){return canAcc()||isPro(me)}
const KICK_ST={pending:'Menunggu ACC Owner',approved:'Disetujui (sudah dikick)',rejected:'Ditolak',restored:'Sudah dipulihkan'};
function kickSheet(id){
  if(!isPro(me))return;
  const {o,box}=topShell('Ajukan kick: '+((users[id]||{}).name||'Pengguna'));
  const why=h('input','fld'),fi=h('input'),pick=h('button','mini ghost','Pilih foto bukti'),im=h('img'),send=h('button','btn','Kirim ke Owner'),cl=h('button','mini ghost','Batal'),err=h('div','err');
  let proof='';why.placeholder='Alasan kick';why.maxLength=200;fi.type='file';fi.accept='image/*';fi.hidden=true;
  im.hidden=true;im.alt='Bukti kick';im.style.cssText='width:100%;max-height:240px;object-fit:contain;border-radius:12px';
  pick.onclick=()=>fi.click();cl.onclick=()=>o.remove();
  fi.onchange=async()=>{const f=fi.files[0];fi.value='';if(!f)return;err.textContent='';try{proof=await proofData(f);im.src=proof;im.hidden=false;pick.textContent='Ganti foto bukti'}catch(e){err.textContent=e.message}};
  send.onclick=async()=>{
    const reason=why.value.trim();
    if(reason.length<3){err.textContent='Tulis alasan kick (minimal 3 huruf)';return}
    if(!proof){err.textContent='Foto bukti wajib dilampirkan';return}
    send.disabled=true;
    try{await db.collection('kicks').add({target:id,by:uid,reason,proof,status:'pending',ts:Date.now()});o.remove();toast('Pengajuan kick dikirim, menunggu ACC Owner')}
    catch(e){err.textContent='Gagal: '+(e.code||e.message);send.disabled=false}
  };
  box.append(why,pick,fi,im,err,send,cl);
}
function kickRow(d){
  const c=h('div','cic'),nm=x=>{const u=users[x]||{};return (u.name||'Pengguna')+' · ID '+(u.rid||'-')};
  c.append(h('div','nm','Kick: '+nm(d.target)),h('div','tm','Diajukan oleh '+nm(d.by)+' · '+new Date(d.ts).toLocaleString(LOC())),h('div',null,'Alasan: '+d.reason),h('b',null,'Bukti kick'));
  if(safeUrl(d.proof)){const im=h('img');im.src=d.proof;im.alt='Bukti kick';im.style.cssText='width:100%;max-height:320px;object-fit:contain;cursor:zoom-in;border-radius:12px;background:#000';im.onclick=()=>zoom(d.proof);c.append(im)}
  else c.append(h('div','err','Foto bukti tidak bisa ditampilkan'));
  return c;
}
async function kickDecide(id,status){
  const ref=db.doc('kicks/'+id);
  await db.runTransaction(async t=>{
    const s=await t.get(ref),d=s.data();
    if(!d||d.status!==(status==='restored'?'approved':'pending'))throw new Error('Sudah diproses');
    if(status!=='rejected')t.update(db.doc('users/'+d.target),{kicked:status==='approved',lastKick:id});
    t.update(ref,{status,decidedBy:uid,at:Date.now()});
  });
}

/* ===== Ban + Tinjauan (banding) =====
   Owner mem-ban dari profil pengguna. Akun yang di-ban melihat layar blokir dan wajib mengirim alasan + foto bukti. Hanya Owner yang bisa ACC di Panel > Tinjauan. */
function banSheet(id){
  if(!isOwnerMe())return;
  const u=users[id]||{};
  const {o,box}=topShell('Ban: '+(u.name||'Pengguna'));o.classList.add('lgx');box.classList.add('lgx');
  const why=h('input','fld'),go=h('button','btn','Ban akun ini'),cl=h('button','mini ghost','Batal'),err=h('div','err');
  why.placeholder='Alasan ban';why.maxLength=200;cl.onclick=()=>o.remove();
  go.onclick=async()=>{
    const r=why.value.trim();if(r.length<3){err.textContent='Tulis alasan ban (minimal 3 huruf)';return}
    go.disabled=true;
    try{await db.doc('users/'+id).update({banned:true,banReason:r,bannedAt:Date.now()});o.remove();toast('Akun di-ban')}
    catch(e){err.textContent='Gagal: '+(e.code||e.message);go.disabled=false}
  };
  box.append(h('div','tm','Akun yang di-ban tidak bisa memakai aplikasi sampai tinjauannya di-ACC Owner.'),why,err,go,cl);
}
async function unban(id){
  await db.doc('users/'+id).update({banned:false,banReason:''});
}
function banGate(){
  const old=document.getElementById('bangate'),ap=document.getElementById('app');
  if(me&&me.banned)localBan='';
  const reasonNow=(me&&me.banned&&me.banReason)||localBan||'';
  if(!(me&&me.banned)&&!localBan){if(old){if(old._stop)old._stop();old.remove();document.body.style.overflow=''}if(ap)ap.inert=false;return}
  if(ap)ap.inert=true;
  document.querySelectorAll('.sheet,.pfp,.ctx,.ctxbg,.ctxg,.cmenu').forEach(e=>{if(e.id!=='bangate')e.remove()});
  if(old){const r=old.querySelector('.bgr');if(r)r.textContent=reasonNow?'Alasan: '+reasonNow:'';return}
  const o=h('div','bangate lgx'),box=h('div','bgc lgx'),ic=h('div','bgi'),ttl=h('h2',null,'Akunmu di-ban'),rs=h('div','bgr',reasonNow?'Alasan: '+reasonNow:''),
    info=h('div','tm','Merasa keliru? Ajukan tinjauan: tulis alasan dan lampirkan foto bukti. Hanya Owner yang bisa menyetujui.'),
    why=h('textarea','fld'),fi=h('input'),pick=h('button','cdrop','Ketuk untuk melampirkan foto bukti'),prev=h('img'),send=h('button','btn','Kirim tinjauan'),err=h('div','err'),hist=h('div','chs'),form=h('div','bgf');
  o.id='bangate';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');document.body.style.overflow='hidden';
  ic.innerHTML='<svg width="38" height="38" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="19" fill="none" stroke="#ff5a5f" stroke-width="4"/><path d="M11 37L37 11" stroke="#ff5a5f" stroke-width="4" stroke-linecap="round"/></svg>';
  why.placeholder='Jelaskan alasan kamu, minimal 10 huruf';why.maxLength=500;why.rows=3;
  fi.type='file';fi.accept='image/*';fi.hidden=true;prev.hidden=true;prev.alt='Foto bukti';prev.style.cssText='max-width:100%;max-height:200px;align-self:center;border-radius:14px';
  let proof='',pending=false;pick.type='button';pick.onclick=()=>fi.click();
  fi.onchange=async()=>{const f=fi.files[0];fi.value='';if(!f)return;err.textContent='';try{proof=await proofData(f);prev.src=proof;prev.hidden=false;pick.textContent='Ganti foto bukti'}catch(e){err.textContent=e.message}};
  send.onclick=async()=>{
    const reason=why.value.trim();
    if(pending){err.textContent='Tinjauan sebelumnya masih menunggu keputusan Owner';return}
    if(reason.length<10){err.textContent='Tulis alasan minimal 10 huruf';return}
    if(!proof){err.textContent='Foto bukti wajib dilampirkan';return}
    send.disabled=true;err.textContent='';
    try{await db.collection('reviews').add({uid,reason,proof,status:'pending',ts:Date.now()});why.value='';proof='';prev.hidden=true;pick.textContent='Ketuk untuk melampirkan foto bukti';err.textContent='Terkirim ✓ Menunggu keputusan Owner'}
    catch(e){err.textContent='Gagal mengirim: '+(e.code||e.message)}
    send.disabled=false;
  };
  form.append(why,pick,fi,prev,send);
  box.append(ic,ttl,rs,info,form,err,hist);o.append(box);document.body.append(o);o.scrollTop=0;
  const RV={pending:'Menunggu keputusan Owner',approved:'Disetujui',rejected:'Ditolak'};
  try{
    o._stop=db.collection('reviews').where('uid','==',uid).onSnapshot(q=>{
      const L=q.docs.map(x=>x.data()).sort((a,b)=>b.ts-a.ts);
      pending=L.some(d=>d.status==='pending');form.hidden=pending;hist.textContent='';
      L.slice(0,4).forEach(d=>hist.append(h('div','tm',new Date(d.ts).toLocaleDateString(LOC())+' · '+(RV[d.status]||d.status))));
    },()=>{});
  }catch(e){}
}
function reviewRow(d){
  const u=users[d.uid]||{},c=h('div','cic');
  c.append(h('div','nm',(u.name||'Pengguna')+' · ID '+(u.rid||'-')),h('div','tm','Diajukan '+new Date(d.ts).toLocaleString(LOC())),h('div','tm','Alasan ban: '+(u.banReason||'-')),h('b',null,'Alasan tinjauan'),h('div',null,d.reason),h('b',null,'Bukti'));
  if(safeUrl(d.proof)){const im=h('img');im.src=d.proof;im.alt='Bukti tinjauan';im.style.cssText='width:100%;max-height:320px;object-fit:contain;cursor:zoom-in;border-radius:12px;background:#000';im.onclick=()=>zoom(d.proof);c.append(im)}
  else c.append(h('div','err','Foto bukti tidak bisa ditampilkan'));
  return c;
}
async function reviewDecide(id,status){
  const ref=db.doc('reviews/'+id);
  await db.runTransaction(async t=>{
    const s=await t.get(ref),d=s.data();
    if(!d||d.status!=='pending')throw new Error('Sudah diproses');
    if(status==='approved')t.update(db.doc('users/'+d.uid),{banned:false,banReason:''});
    t.update(ref,{status,decidedBy:uid,at:Date.now()});
  });
}
function adminPanel(){
  if(!canPanel()||document.getElementById('apanel'))return;
  const o=h('div','pfp lgx'),box=h('div','gpbox'),bar=h('div','shcats'),list=h('div','res'),back=h('button','mini ghost','‹ Kembali');o.id='apanel';
  const kinds=h('div','shcats');
  let tab='pending',rows=null,fail='',kind='topup',stop=()=>{};back.style.alignSelf='flex-start';
  const tabs=[['pending','Menunggu'],['approved','Diterima'],['rejected','Ditolak']];
  const paint=()=>{
    list.textContent='';
    [...bar.children].forEach((b,i)=>b.classList.toggle('on',tabs[i][0]===tab));
    if(fail){list.append(h('div','empty',fail));return}
    if(!rows){list.append(h('div','empty','Memuat…'));return}
    if(kind==='ban'){
      const B=Object.keys(users).filter(i=>users[i]&&users[i].banned);
      if(!B.length){list.append(h('div','empty','Tidak ada akun yang di-ban.'));return}
      B.forEach(i=>{const u=users[i],c=h('div','cic'),row=h('div','cip'),re=h('button','mini go','Buka ban');
        c.append(h('div','nm',(u.name||'Pengguna')+' · ID '+(u.rid||'-')),h('div','tm','Alasan: '+(u.banReason||'-')));
        re.onclick=()=>actionSheet([['userplus','Ya, buka ban',async()=>{try{await unban(i);toast('Ban dibuka')}catch(e){toast('Gagal: '+(e.code||e.message))}}]],h('h2',null,'Buka ban akun ini?'));
        row.append(re);c.append(row);list.append(c)});
      return;
    }
    const L=rows.filter(x=>x.status===tab||(tab==='approved'&&x.status==='restored')).sort((a,b)=>tab==='pending'?a.ts-b.ts:b.ts-a.ts);
    if(!L.length){list.append(h('div','empty','Tidak ada permintaan.'));return}
    if(kind==='review'){L.forEach(d=>{
      const c=reviewRow(d),row=h('div','cip');
      if(d.status==='pending'&&canAcc()){
        const ok=h('button','mini go','ACC (buka ban)'),no=h('button','mini ghost','Tolak');
        const act=st=>async()=>{ok.disabled=no.disabled=true;try{await reviewDecide(d.id,st);toast(st==='approved'?'Tinjauan disetujui, ban dibuka':'Tinjauan ditolak')}catch(e){toast('Gagal: '+(e.code||e.message));ok.disabled=no.disabled=false}};
        ok.onclick=()=>actionSheet([['userplus','Ya, buka ban',act('approved')]],h('h2',null,'Setujui tinjauan dan buka ban?'));
        no.onclick=()=>actionSheet([['trash','Ya, tolak',act('rejected'),true]],h('h2',null,'Tolak tinjauan?'));
        row.append(ok,no);
      }else row.append(h('div','tm',TOP_ST[d.status]||d.status));
      c.append(row);list.append(c);
    });return}
    if(kind==='kick'){L.forEach(d=>{
      const c=kickRow(d),row=h('div','cip');
      const act=(btns,st)=>async()=>{btns.forEach(b=>b.disabled=true);try{await kickDecide(d.id,st);toast(KICK_ST[st])}catch(e){toast('Gagal: '+(e.code||e.message));btns.forEach(b=>b.disabled=false)}};
      if(!canAcc())row.append(h('div','tm',KICK_ST[d.status]||d.status));
      else if(d.status==='pending'){
        const ok=h('button','mini go','ACC kick'),no=h('button','mini ghost','Tolak');
        ok.onclick=()=>actionSheet([['trash','Ya, kick',act([ok,no],'approved'),true]],h('h2',null,'Kick pengguna ini dari Grup Umum?'));
        no.onclick=act([ok,no],'rejected');row.append(ok,no);
      }else if(d.status==='approved'){const re=h('button','mini ghost','Pulihkan');re.onclick=act([re],'restored');row.append(re)}
      else row.append(h('div','tm',KICK_ST[d.status]||d.status));
      c.append(row);list.append(c);
    });return}
    L.forEach(d=>{
      const u=users[d.uid]||{},c=topRow(d),row=h('div','cip');
      c.prepend(h('div','nm',(u.name||'Pengguna')+' · ID '+(u.rid||'-')));
      if(d.status==='pending'){
        if(d.uid===uid&&!canAcc())row.append(h('div','tm','Permintaanmu sendiri harus di-ACC orang lain'));
        else{
          const ok=h('button','mini go','ACC'),no=h('button','mini ghost','Tolak');
          const act=async st=>{ok.disabled=no.disabled=true;try{await topDecide(d.id,st);toast(TOP_ST[st])}catch(e){toast('Gagal: '+(e.code||e.message));ok.disabled=no.disabled=false}};
          ok.onclick=()=>actionSheet([['userplus','Ya, tambahkan '+rcf(d.coins)+' RC',()=>act('approved')]],h('h2',null,'Rp'+rcf(d.price)+' sudah masuk di DANA?'));
          no.onclick=()=>actionSheet([['trash','Ya, tolak',()=>act('rejected'),true]],h('h2',null,'Tolak permintaan?'));
          row.append(ok,no);
        }
      }
      c.append(row);list.append(c);
    });
  };
  tabs.forEach(([k,n])=>{const b=h('button','shcat',n);b.type='button';b.onclick=()=>{tab=k;paint()};bar.append(b)});
  const load=k=>{
    stop();kind=k;rows=null;fail='';[...kinds.children].forEach(b=>b.classList.toggle('on',b.dataset.k===k));
    if(k==='ban'){bar.style.display='none';rows=[];paint();return}
    bar.style.display='';
    const q0=db.collection(k==='kick'?'kicks':k==='review'?'reviews':'topups');
    stop=(k==='topup'||canAcc()?q0.orderBy('ts','desc').limit(50):q0.where('by','==',uid)).onSnapshot(q=>{rows=q.docs.map(x=>Object.assign({id:x.id},x.data()));paint()},e=>{fail='Gagal memuat: '+(e.code||e.message);paint()});
    paint();
  };
  [['topup','Koin'],['kick','Kick']].concat(canAcc()?[['review','Tinjauan'],['ban','Ban']]:[]).forEach(([k,n])=>{const b=h('button','shcat',n);b.type='button';b.dataset.k=k;b.onclick=()=>load(k);kinds.append(b)});
  back.onclick=()=>{stop();o.remove()};
  box.append(back,h('h2',null,'Panel'),kinds,bar,list);o.append(box);document.body.append(o);load('topup');
}
async function topDecide(id,status){
  const ref=db.doc('topups/'+id);
  await db.runTransaction(async t=>{
    const s=await t.get(ref),d=s.data();if(!d||d.status!=='pending')throw new Error('Sudah diproses');
    if(status==='approved'){
      const ur=db.doc('users/'+d.uid),x=(await t.get(ur)).data()||{};
      if(typeof x.rc!=='number')throw new Error('Saldo pengguna belum siap');
      t.update(ur,{rc:x.rc+d.coins,lastTopup:id});
    }
    t.update(ref,{status,by:uid,at:Date.now()});
  });
}
/* Admin dibayar Rupiah lewat WhatsApp, lalu diaktifkan manual di Firestore (role & adminUntil). */
const ADMIN_ITEMS=[
  {title:'Admin Mingguan',days:7,price:'Rp5.000',img:'img/admin-weekly.jpg'},
  {title:'Admin Bulanan',days:30,price:'Rp20.000',img:'img/admin-monthly.jpg'}
];
const ADMIN_PERKS=['Logo perisai R + label Admin di samping nama','Posisi di atas VIP pada daftar anggota Grup Umum','Kirim dan hapus Pengumuman Admin','Hapus pesan untuk semua di Grup Umum (kecuali pesan Owner)'];
function adminCard(it,perks=ADMIN_PERKS){
  const card=h('div','shi');let im;
  if(it.img){im=h('img');im.src=it.img;im.alt=it.title;im.loading='lazy';im.style.cssText='width:100%;height:auto;aspect-ratio:2/1'}
  else{im=h('div',null,'⚡ '+it.title);im.style.cssText='width:100%;aspect-ratio:3/1;display:flex;align-items:center;justify-content:center;color:#fff;font-size:20px;font-weight:800;background:linear-gradient(135deg,#7c3aed,#db2777)'}
  const row=h('div','shb'),t=h('div','sht'),b=h('a','mini go','Beli');
  t.append(h('b',null,it.title),h('span',null,'Masa aktif '+it.days+' hari'),h('b',null,it.price));
  const ul=h('ul');ul.style.cssText='margin:6px 0 0;padding-left:16px;font-size:12px;line-height:1.5';
  perks.forEach(x=>ul.append(h('li',null,x)));t.append(ul);
  b.href=WA_BUY+'?text='+encodeURIComponent('Halo, saya mau beli '+it.title+' ('+it.days+' hari) seharga '+it.price+'.\nID akun: '+((me&&me.rid)||'-'));
  b.target='_blank';b.rel='noopener noreferrer';b.style.textDecoration='none';
  row.append(t,b);card.append(im,row);return card;
}
/* Admin Pro dibayar lewat WhatsApp lalu diaktifkan Owner di Firestore (role 'adminpro' & adminUntil). */
const PRO_ITEMS=[
  {title:'Admin Pro Mingguan',days:7,price:'Rp50.000'},
  {title:'Admin Pro Bulanan',days:30,price:'Rp100.000'}
];
const PRO_PERKS=['Label Admin Pro di samping nama','Kirim dan hapus Pengumuman Admin','Ajukan kick dengan foto bukti','Kick berlaku setelah di-ACC Owner','ACC isi koin lewat Panel','Pantau status pengajuan kick di Panel'];
function buildShop(p){
  const w=h('div','shop');
  const hd=h('div','shh'),ht=h('div');ht.append(h('b',null,'RafChat Shop'),h('span',null,'Tukar coin dengan item spesial'));hd.append(shopLogo(54),ht);
  const wl=h('div','wal');
  const a=h('div','wa'),c=h('span','coin','RC');a.append(c,h('span',null,me&&me.rc!=null?rcf(me.rc):'…'),h('span','wu','RC'));
  const idb=h('button','wid',me&&me.rid?'ID: '+me.rid+' · salin':'Menyiapkan ID…');idb.disabled=!(me&&me.rid);
  idb.onclick=()=>{if(me&&me.rid)copyText(me.rid,'ID disalin')};
  const buy=h('button','btn wbuy','Isi koin');buy.onclick=topupSheet;
  wl.append(h('div','wl','Saldo coin'),a,idb,buy);
  const st=h('div','shst'+(badgeOf(me)?' on':''),vipLine());
  const bar=h('div','shcats'),sec={};
  w.append(hd,wl,ciCard(),promoBox(),bar);
  [['vip','VIP'],['admin','Admin'],['pro','Admin Pro'],['frame','Bingkai'],['fx','Warna nama'],['title','Gelar'],['stk','Stiker']].forEach(([k,label])=>{
    const s=sec[k]=h('div','shsec'),c=h('button','shcat',label);
    s.hidden=k!==shopCat;c.type='button';c.classList.toggle('on',k===shopCat);
    c.onclick=()=>{shopCat=k;[...bar.children].forEach(x=>x.classList.toggle('on',x===c));Object.entries(sec).forEach(([n,el])=>el.hidden=n!==k)};
    bar.append(c);w.append(s);
  });
  sec.vip.append(st);
  if(isAdm(me))sec.admin.append(h('div','shst on',me.adminUntil?'Admin aktif sampai '+new Date(me.adminUntil).toLocaleDateString(LOC(),{day:'numeric',month:'long',year:'numeric'}):'Kamu admin'));
  ADMIN_ITEMS.forEach(it=>sec.admin.append(adminCard(it)));
  if(isPro(me))sec.pro.append(h('div','shst on',me.adminUntil?'Admin Pro aktif sampai '+new Date(me.adminUntil).toLocaleDateString(LOC(),{day:'numeric',month:'long',year:'numeric'}):'Kamu Admin Pro'));
  PRO_ITEMS.forEach(it=>sec.pro.append(adminCard(it,PRO_PERKS)));
  SHOP_ITEMS.forEach(it=>{
    const card=h('div','shi'),im=h('img');im.src=it.img;im.alt=it.title;im.loading='lazy';
    const row=h('div','shb'),t=h('div','sht'),b=h('button','mini go','Beli');
    t.append(h('b',null,it.title),h('span',null,it.desc),priceTag(it.price));
    b.onclick=()=>buyConfirm(it);
    row.append(t,b);card.append(im,row);sec.vip.append(card);
  });
  Object.entries(FRAMES).sort((x,y)=>x[1].price-y[1].price).forEach(([id,d])=>sec.frame.append(perkCard(id,d,'frame')));
  Object.entries(NFX).forEach(([id,d])=>sec.fx.append(perkCard(id,d,'fx')));
  Object.entries(GELAR).forEach(([id,d])=>sec.title.append(perkCard(id,d,'gelar')));
  sec.title.append(perkCard('ttl',TITLE_ITEM,'title'));
  Object.entries(STK_PACKS).forEach(([id,d])=>sec.stk.append(perkCard(id,d,'stk')));
  p.append(w);
}
async function equip(field,val){
  try{await db.doc('users/'+uid).set(field==='gelar'&&val?{gelar:val,title:''}:{[field]:val},{merge:true})}
  catch(e){toast(e.code==='permission-denied'?'Ditolak: publish firestore.rules terbaru':'Gagal menyimpan')}
}
function perkCard(id,d,kind){
  const c=h('div','shp'),pv=h('div','shpv'),t=h('div','sht'),b=h('button','mini go');
  const owned=hasOwn(me,id),field=kind==='frame'?'frame':kind==='fx'?'nameFx':kind==='gelar'?'gelar':null;
  if(kind==='frame')pv.append(avatar(Object.assign({},me,{frame:id,own:[id]})));
  else if(kind==='fx'){const s=h('b',null,'Aa');applyFx(s,{nameFx:id,own:[id]});pv.append(s)}
  else if(kind==='gelar'){const m=h('span','gmed '+id);m.innerHTML=gIco(id);pv.append(m)}
  else if(kind==='title'){const ic=h('span');ic.style.lineHeight='0';ic.innerHTML='<svg viewBox="0 0 48 48" width="36" height="36" aria-hidden="true"><defs><linearGradient id="tgl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd86b"/><stop offset="1" stop-color="#ff8a00"/></linearGradient></defs><path d="M8 8h18l16 16a3 3 0 0 1 0 4L28 42a3 3 0 0 1-4 0L8 26z" fill="url(#tgl)"/><circle cx="17" cy="17" r="3.5" fill="#fff"/><path d="M21 31l9-9" stroke="#fff" stroke-opacity=".75" stroke-width="2.5" stroke-linecap="round"/></svg>';pv.append(ic)}
  else{const im=h('img');im.src=premStkS(id,0);im.alt=d.n;pv.append(im)}
  {const nm=h('b',null,kind==='gelar'?null:d.n);if(kind==='gelar')nm.append(gelarTag(id));t.append(nm,h('span',null,d.desc))}
  if(!owned){b.textContent='Beli';t.append(priceTag(d.price));b.onclick=()=>buyConfirm({id,title:d.n,price:d.price})}
  else if(field){const on=me[field]===id;b.textContent=on?'Lepas':'Pakai';if(on)b.classList.add('ghost');b.onclick=()=>equip(field,on?'':id)}
  else if(kind==='title'){b.textContent=me.title?'Ubah':'Atur';b.onclick=titleSheet}
  else{b.textContent='Dimiliki';b.classList.add('ghost');b.disabled=true}
  c.append(pv,t,b);return c;
}
function titleSheet(){
  if(document.querySelector('.sheet'))return;
  const o=h('div','sheet'),box=h('div','sc'),inp=h('input','fld'),ok=h('button','btn','Simpan'),off=h('button','mini ghost','Lepas gelar'),err=h('div','err');
  inp.placeholder='Contoh: Sultan Kontrakan';inp.maxLength=20;inp.value=(me&&me.title)||'';
  box.append(h('h2',null,'Gelar kustom'),h('div','tm shc','Maksimal 20 huruf. Tampil di samping namamu.'),inp,ok,off,err);off.style.alignSelf='center';
  o.onclick=e=>{if(e.target===o)o.remove()};
  const save=async v=>{ok.disabled=off.disabled=true;try{await db.doc('users/'+uid).set({title:v},{merge:true});o.remove();toast(v?'Gelar disimpan':'Gelar dilepas')}catch(e){err.textContent='Gagal menyimpan';ok.disabled=off.disabled=false}};
  ok.onclick=()=>{const v=inp.value.trim();if(!v){err.textContent='Isi gelarnya dulu';return}save(v)};
  off.onclick=()=>save('');
  o.append(box);document.body.append(o);setTimeout(()=>inp.focus(),50);
}
function buyConfirm(it){
  if(document.querySelector('.sheet'))return;
  const bal=me&&me.rc!=null?me.rc:0,promo=shopPromo;
  const o=h('div','sheet'),box=h('div','sc'),err=h('div','err'),ok=h('button','btn'),no=h('button','mini ghost','Batal');
  const pr=h('div','tm shc'),af=h('div','tm shc');
  no.style.alignSelf='center';
  const p=promo?promoPrice(it.price):it.price,enough=bal>=p;
  pr.textContent=promo?'Harga '+rcf(it.price)+' → '+rcf(p)+' RC (diskon '+PROMO_PCT+'%) · Saldo kamu '+rcf(bal)+' RC':'Harga '+rcf(it.price)+' RC · Saldo kamu '+rcf(bal)+' RC';
  af.textContent=enough?'Sisa saldo setelah beli: '+rcf(bal-p)+' RC':'Tutup ini lalu tap “Beli coin” untuk isi saldo.';
  ok.textContent=enough?'Beli sekarang':'Saldo tidak cukup';ok.disabled=!enough;
  box.append(h('h2',null,it.title),pr,af);
  if(it.days&&vipOn(me))box.append(h('div','tm shc','Masa aktif VIP kamu akan diperpanjang '+it.days+' hari.'));
  box.append(ok,no,err);
  no.onclick=()=>o.remove();o.onclick=e=>{if(e.target===o)o.remove()};
  ok.onclick=async()=>{ok.disabled=true;no.disabled=true;err.textContent='';
    try{if(it.days)await buyVip(it,promo);else await buyItem(it,promo);if(promo){shopPromo='';shopPromoDraft=''}o.remove();toast(it.days?'Berhasil! '+it.title+' aktif':'Berhasil! '+it.title+' jadi milikmu')}
    catch(e){if(promo&&/sudah dipakai|tidak ditemukan/.test(e.message||'')){shopPromo='';o.remove();fillBody()}err.textContent=e.code==='permission-denied'?'Pembelian ditolak. Cek jam perangkat dan pastikan firestore.rules terbaru sudah dipublish':(e.message||'Gagal membeli');ok.disabled=false;no.disabled=false}};
  o.append(box);document.body.append(o);
}
async function buyItem(it,promo){
  const ref=db.doc('users/'+uid),pref=promo?db.doc('promos/'+promo):null;
  await db.runTransaction(async t=>{
    const s=await t.get(ref),d=s.data()||{},own=Array.isArray(d.own)?d.own:[];
    let price=it.price;const u={};
    if(pref){const ps=await t.get(pref);if(!ps.exists)throw new Error('Kode promo tidak ditemukan');if(ps.data().usedBy)throw new Error('Kode promo ini sudah dipakai');price=promoPrice(it.price);u.promoUse=promo}
    if(own.includes(it.id))throw new Error('Item ini sudah kamu miliki');
    if(typeof d.rc!=='number'||d.rc<price)throw new Error('Saldo RC tidak cukup');
    if(pref)t.update(pref,{usedBy:uid,usedAt:Date.now()});
    t.update(ref,Object.assign({rc:d.rc-price,own:own.concat(it.id),lastBuy:it.id},u));
  });
}
async function buyVip(it,promo){
  const ref=db.doc('users/'+uid),pref=promo?db.doc('promos/'+promo):null;
  await db.runTransaction(async t=>{
    const s=await t.get(ref),d=s.data()||{};
    let price=it.price;const u={};
    if(pref){const ps=await t.get(pref);if(!ps.exists)throw new Error('Kode promo tidak ditemukan');if(ps.data().usedBy)throw new Error('Kode promo ini sudah dipakai');price=promoPrice(it.price);u.promoUse=promo}
    if(typeof d.rc!=='number'||d.rc<price)throw new Error('Saldo RC tidak cukup');
    const now=Date.now(),base=Math.max(now,d.vipUntil||0);
    if(pref)t.update(pref,{usedBy:uid,usedAt:Date.now()});
    t.update(ref,Object.assign({rc:d.rc-price,vipUntil:base+it.days*864e5,vipPlan:it.plan,vipAt:now},u));
  });
}
function inviteApp(){const u=location.origin+location.pathname,t='Chat bareng aku di RafChat';if(navigator.share)navigator.share({title:'RafChat',text:t,url:u}).catch(()=>{});else if(navigator.clipboard)navigator.clipboard.writeText(t+' '+u).then(()=>toast('Tautan disalin')).catch(()=>toast(u));else toast(u)}
function dmId(o){return [uid,o].sort().join('|')}
function unreadOf(list,id){return list.filter(m=>m.from!==uid&&m.ts>(reads[id]||0)).length}
function mine(c){return c==='general'||(c.startsWith('g:')?!!myG[c.slice(2)]:c.split('|').includes(uid))}
function groups(){const map={general:[]};Object.keys(myG).forEach(k=>{map['g:'+k]=[]});msgs.forEach(m=>{if(mine(m.chat))(map[m.chat]=map[m.chat]||[]).push(m)});return map}

let myC=[];
let follows=[],chans=[],chOn=false,chCur=null,chUn=null,chSeen={},lite=false,unlockedAt=0,hiddenAt=0,chRef=null;
try{chSeen=JSON.parse(localStorage.getItem('rc_chseen')||'{}')||{};lite=localStorage.getItem('rc_lite')==='1'}catch(e){}
let pins=[],blocked=[],rawMsgs=[],cx={},cxChat=null,cxUn=null,editing=null,chatQ='',mentSet={},lastSeenW=0;
let typWarned=false;
function typErr(e){if(typWarned||!e)return;if(e.code==='permission-denied'){typWarned=true;toast('Indikator mengetik: publish firestore.rules terbaru dulu')}else if(e.code==='resource-exhausted'){typWarned=true;toast('Jatah Firestore hari ini habis, indikator mengetik belum jalan')}}
let typUnsub=null,typChat=null,typSeen={},typTimer=null,typOff=null,lastTypW=0;
function saveContacts(list){return db.doc('contacts/'+uid).set({list:Array.from(new Set(list))},{merge:true})}
function saveArch(next){arch=next;try{localStorage.setItem('rc_arch',JSON.stringify(arch))}catch(e){}fillBody();return db.doc('contacts/'+uid).set({list:Array.from(new Set(myC)),arch},{merge:true}).catch(()=>toast('Arsip hanya tersimpan di perangkat ini'))}
function init(){
  tm=setTimeout(()=>{if(!ready)say('Koneksi lambat atau diblokir. Ganti jaringan (Wi-Fi atau data seluler), lalu muat ulang halaman.')},20000);
  Promise.all([claude.use('user'),claude.use('db'),window.SBAUTH?SBAUTH.ready:null]).then(async([u,d])=>{
    if(!u||!d){say('Masuk ke akun Claude untuk memakai RafChat.');return}
    db=d;uid=await u.id();if(window.SBAUTH&&SBAUTH.notice){toast(SBAUTH.notice);SBAUTH.notice=''}listenCalls();listenGroups();listenGeneral();listenAnn();listenStories();startTick();
    db.doc('contacts/'+uid).onSnapshot(c=>{const cd=c.exists?c.data():{};myC=cd.list||[];pins=Array.isArray(cd.pins)?cd.pins:[];blocked=Array.isArray(cd.blocked)?cd.blocked:[];syncBlk();follows=Array.isArray(cd.follows)?cd.follows:[];refilter();if(Array.isArray(cd.arch)){arch=cd.arch;try{localStorage.setItem('rc_arch',JSON.stringify(arch))}catch(e){}}if(ready&&screen==='main')fillBody()},()=>{});
    db.collection('users').onSnapshot(s=>{const prev=users;users={};s.docs.forEach(x=>{const v=x.data();if(v&&v.uid)users[v.uid]=v});me=users[uid]||null;banGate();refilter();syncBlk();const first=!ready;ready=true;clearTimeout(tm);if(!first&&me&&sameBase(prev,users)){paintTicks();const sb=$('#chsub');if(openChat&&sb)setSub(sb,chatInfo(openChat));return}render();pingSeen(true)},e=>say('Gagal membaca data: '+((e&&(e.code||e.message))||e)));
    db.collection('msgs').orderBy('ts','desc').limit(60).onSnapshot(s=>{rawMsgs=s.docs.map(x=>Object.assign({id:x.id},x.data()));refilter();checkNew();if(ready)render()},()=>{});
  }).catch(e=>say('Gagal terhubung: '+((e&&(e.code||e.message))||e)));
}
function render(){
  if(!ready)return;
  if(openChat){typListen();cxListen()}else{if(typUnsub||lastTypW)typStop();if(cxUn)cxStop()}
  if(!me){if(screen!=='onboard')onboard();return}
  ensureAcct();
  if(deepChat&&!openChat&&screen!=='settings'&&mine(deepChat)){openChat=deepChat;deepChat=null;reads[openChat]=Date.now();saveReads();try{history.replaceState(null,'',location.pathname)}catch(e){}}
  if(screen==='settings')return;
  if(openChat){if(screen!=='chat:'+openChat)buildChat();else{fillMsgs();gPaint()}return}
  if(screen!=='main')buildMain();
  fillBody();
}
function form(box,init,label,cb){
  let color=init.color||COLORS[0],photo=safePhoto(init.photo)?init.photo:'';
  const av=h('div','av big'),n=h('input','fld'),a=h('input','fld'),sw=h('div','sw'),pr=h('div','sw'),err=h('div','err'),btn=h('button','btn',label);
  const fi=h('input'),pick=h('button','mini ghost','Pilih foto'),del=h('button','mini ghost','Hapus foto');
  fi.type='file';fi.accept='image/*';fi.hidden=true;
  n.placeholder='Nama';n.maxLength=25;n.value=init.name||'';
  a.placeholder='Info tentang kamu';a.maxLength=80;a.value=init.about||'';
  const paint=()=>{av.textContent='';av.style.background=color;av.classList.toggle('ph',!!photo);if(photo){const im=h('img');im.src=photo;im.alt='';av.append(im)}else av.textContent=(n.value.trim()[0]||'?').toUpperCase();del.hidden=!photo};
  const dots=COLORS.map(c=>{const d=h('button','dot');d.style.background=c;d.onclick=()=>{color=c;paint();dots.forEach(x=>x.classList.toggle('on',x===d))};if(c===color)d.classList.add('on');sw.append(d);return d});
  pick.onclick=()=>fi.click();av.onclick=()=>fi.click();av.style.cursor='pointer';
  del.onclick=()=>{photo='';paint()};
  fi.onchange=async()=>{const f=fi.files[0];fi.value='';if(!f)return;err.textContent='';try{photo=await squarePhoto(f,224,.8);paint()}catch(e){err.textContent=e.message}};
  n.oninput=paint;paint();
  btn.onclick=async()=>{const name=n.value.trim();if(name.length<2){err.textContent='Nama minimal 2 karakter';return}btn.disabled=true;err.textContent='';
    try{await cb({uid,name,about:a.value.trim()||'Halo! Saya pakai RafChat',color,photo});err.textContent='Tersimpan ✓'}catch(e){err.textContent='Gagal menyimpan: '+(e.code||e.message)}btn.disabled=false};
  pr.append(pick,del);box.append(av,pr,sw,n,a,btn,err,fi);
}
/* ===== Login Google lewat Supabase (diikat ke akun Firebase lewat /api/auth-bridge, uid & profil tetap) ===== */
const GLOGO='<svg viewBox="0 0 48 48" width="20" height="20"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.7c4.3-4 6.9-9.9 6.9-17.1z"/><path fill="#FBBC05" d="M10.5 28.7A14.5 14.5 0 0 1 9.5 24c0-1.6.3-3.2.8-4.7l-7.9-6.1A24 24 0 0 0 0 24c0 3.9.9 7.5 2.6 10.8l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.7c-2.1 1.4-4.9 2.3-8.5 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"/></svg>';
function gBtn(label,fn){
  const b=h('button','gbtn'),i=h('span','gi');i.innerHTML=GLOGO;b.append(i,h('span',null,label));
  b.onclick=async()=>{if(b.disabled)return;b.disabled=true;b.classList.add('wait');try{await fn()}catch(e){const m=sgErrMsg(e);if(m){toast(m);console.error('Google login',e)}}b.disabled=false;b.classList.remove('wait')};
  return b;
}
/* ===== Login Facebook ===== */
const FLOGO='<svg viewBox="0 0 24 24" width="22" height="22"><path fill="#fff" d="M24 12a12 12 0 1 0-13.9 11.85v-8.38H7.08V12h3.02V9.36c0-2.98 1.78-4.63 4.5-4.63 1.3 0 2.67.23 2.67.23v2.93h-1.5c-1.49 0-1.95.92-1.95 1.87V12h3.32l-.53 3.47h-2.79v8.38A12 12 0 0 0 24 12z"/></svg>';
function fbBtn(label,fn){
  const b=h('button','gbtn fbtn'),i=h('span','gi');i.innerHTML=FLOGO;b.append(i,h('span',null,label));
  b.onclick=async()=>{if(b.disabled)return;b.disabled=true;b.classList.add('wait');try{await fn()}catch(e){const m=fbErrMsg(e);if(m){toast(m);console.error('Facebook login',e)}}b.disabled=false;b.classList.remove('wait')};
  return b;
}
function fUser(){try{const u=firebase.auth().currentUser;return u&&(u.providerData||[]).find(x=>x.providerId==='facebook.com')||null}catch(e){return null}}
function fbErrMsg(e){
  if(e&&e.code==='auth/account-exists-with-different-credential')return 'Email ini sudah dipakai lewat cara login lain. Masuk dengan Google dulu';
  return gErrMsg(e).replace(/Google/g,'Facebook');
}
async function fbConnect(askSwitch){
  const A=firebase.auth(),prov=new firebase.auth.FacebookAuthProvider(),cu=A.currentUser;
  if(!cu)throw new Error('Belum masuk');
  if(fUser())return{linked:true};
  try{await cu.linkWithPopup(prov);return{linked:true}}
  catch(e){
    if(e&&e.code==='auth/credential-already-in-use'&&e.credential){
      if(askSwitch&&!confirm('Akun Facebook ini sudah punya profil RafChat. Masuk ke akun itu? Profil di perangkat ini akan diganti.'))return{};
      await A.signInWithCredential(e.credential);toast('Masuk ke akun yang sudah ada…');setTimeout(()=>location.reload(),600);return{switched:true};
    }
    throw e;
  }
}
function gUser(){try{const u=firebase.auth().currentUser;if(!u)return null;return (u.providerData||[]).find(x=>x.providerId==='google.com')||(window.SBAUTH&&SBAUTH.linked())||null}catch(e){return null}}
function gErrMsg(e){
  const c=(e&&e.code)||'';
  if(c==='auth/popup-closed-by-user'||c==='auth/cancelled-popup-request')return '';
  if(c==='auth/popup-blocked')return 'Popup diblokir browser. Izinkan popup lalu coba lagi';
  if(c==='auth/operation-not-allowed')return 'Login Google belum diaktifkan di Firebase (Authentication > Sign-in method)';
  if(c==='auth/unauthorized-domain')return 'Domain ini belum didaftarkan di Firebase (Authentication > Settings > Authorized domains)';
  if(c==='auth/network-request-failed')return 'Koneksi bermasalah, coba lagi';
  if(c==='auth/web-storage-unsupported'||c==='auth/operation-not-supported-in-this-environment')return 'Browser ini tidak mendukung login Google. Buka lewat Chrome atau Safari biasa';
  return 'Gagal login Google: '+(c||'error')+((e&&e.message)?' — '+String(e.message).replace(/^Firebase: /,'').slice(0,120):'');
}
function sgErrMsg(e){
  const c=(e&&e.code)||'';
  if(c==='sb-not-configured')return 'Login Google belum diaktifkan: isi js/supabase-config.js (Supabase)';
  if(c==='no-user')return 'Belum masuk';
  return 'Gagal login Google'+((e&&e.message)?': '+String(e.message).slice(0,120):'');
}
async function googleConnect(askSwitch){
  if(!firebase.auth().currentUser)throw new Error('Belum masuk');
  if(gUser())return{linked:true};
  if(!window.SBAUTH)throw Object.assign(new Error('Supabase belum dimuat'),{code:'sb-not-configured'});
  await SBAUTH.start('link',{ask:!!askSwitch});   /* pindah ke Google, hasilnya diproses saat halaman kembali (SBAUTH.ready) */
  return{};
}
function acctList(){try{const a=JSON.parse(localStorage.getItem('rc_accts')||'[]');return Array.isArray(a)?a.filter(x=>x&&x.uid&&x.email):[]}catch(e){return[]}}
function acctRemember(){
  const g=gUser();if(!g||!uid)return;
  const a=acctList().filter(x=>x.uid!==uid);
  a.unshift({uid,email:g.email||'',name:(me&&me.name)||g.displayName||'Akun',color:(me&&me.color)||COLORS[0]});
  try{localStorage.setItem('rc_accts',JSON.stringify(a.slice(0,6)))}catch(e){}
}
async function googleSwitch(email){
  if(!window.SBAUTH)throw Object.assign(new Error('Supabase belum dimuat'),{code:'sb-not-configured'});
  await SBAUTH.start('signin',{email:email||''});
}
function needGoogleWarn(){return gUser()||fUser()?false:!confirm('Akun ini belum terhubung Google atau Facebook. Kalau kamu pindah atau keluar, akun ini tidak bisa dibuka lagi. Lanjutkan?')}
async function doLogout(){
  if(needGoogleWarn())return;
  if(!confirm('Keluar dari akun ini?'))return;
  try{if(db&&uid&&me&&!me.hideSeen)await db.doc('users/'+uid).update({on:false,seen:Date.now()})}catch(e){}
  try{if(window.SBAUTH)await SBAUTH.signOut()}catch(e){}
  try{await firebase.auth().signOut()}catch(e){toast('Gagal keluar');return}
  location.reload();
}
function acctSec(){
  const w=h('div','gsec');
  w.append(h('div','tm','Akun'));
  const g=gUser();if(g)acctRemember();
  acctList().filter(x=>x.uid!==uid).forEach(a=>{
    const r=h('button','acr'),av=h('div','av'),t=h('div','act');
    av.style.background=a.color;av.textContent=(a.name||'?')[0].toUpperCase();
    t.append(h('div','acn',a.name),h('div','tm',a.email));r.append(av,t,h('span','adm','Pindah'));
    r.onclick=async()=>{if(needGoogleWarn())return;if(!confirm('Pindah ke akun '+a.email+'?'))return;try{await googleSwitch(a.email)}catch(e){const m=gErrMsg(e);if(m)toast(m)}};
    w.append(r);
  });
  const row=h('div','acts');
  row.append(gBtn('Tambah akun',async()=>{if(needGoogleWarn())return;await googleSwitch('')}));
  const lo=h('button','mini out','Keluar');lo.onclick=doLogout;
  w.append(row,lo);return w;
}
function googleSec(){
  const w=h('div','gsec');
  const draw=()=>{
    w.textContent='';const g=gUser();
    if(g){w.append(h('div','tm','Akun Google'),h('div','gok','✓ Terhubung · '+(g.email||g.displayName||'Google')))}
    else w.append(h('div','tm','Hubungkan Google agar akunmu aman dan bisa dibuka di perangkat lain'),gBtn('Hubungkan Google',async()=>{const r=await googleConnect(true);if(r.linked){toast('Google terhubung');draw()}}));
  };
  draw();
  const f=h('div');
  const drawF=()=>{f.textContent='';if(fUser())f.append(h('div','gok','✓ Facebook terhubung'));else f.append(fbBtn('Hubungkan Facebook',async()=>{const r=await fbConnect(true);if(r.linked){toast('Facebook terhubung');drawF()}}))};
  drawF();const box=h('div');box.append(w,f);return box;
}
function onboard(init){
  screen='onboard';app.textContent='';
  init=init||{};
  const g=gUser(),fb=fUser(),done=g||fb;
  if(!init.name&&done&&done.displayName)init.name=String(done.displayName).slice(0,25);
  const f=h('div','form lgcard');f.append(logo(),h('h2',null,done?'Lengkapi profilmu':'Selamat datang di RafChat'),h('p',null,done?'Tinggal nama dan info singkat, lalu mulai mengobrol.':'Masuk agar akunmu aman dan bisa dibuka di perangkat lain.'));
  const next=()=>{const u=gUser()||fUser()||{};onboard({name:String(u.displayName||'').slice(0,25)})};
  if(done)f.append(h('div','gok','✓ '+(g?'Google':'Facebook')+' terhubung'));
  else f.append(gBtn('Lanjutkan dengan Google',async()=>{const r=await googleConnect(false);if(r.linked)next()}),fbBtn('Lanjutkan dengan Facebook',async()=>{const r=await fbConnect(false);if(r.linked)next()}),h('div','gor','atau isi manual'));
  form(f,init,'Mulai',d=>db.doc('users/'+uid).set(d));
  const w=h('div','lgwrap');w.append(h('i','lgb b1'),h('i','lgb b2'),h('i','lgb b3'),f);app.append(w);
}
const TABS=['chats','status','contacts','shop','profile'];
function ensureCss(){if(document.getElementById('swcss'))return;const st=document.createElement('style');st.id='swcss';st.textContent="/* Geser antar tab */\n#body{overflow:hidden;position:relative}\n#pager{display:flex;height:100%;width:100%;transition:transform .38s cubic-bezier(.22,.8,.3,1);will-change:transform;touch-action:pan-y}\n#pager.drag{transition:none}\n.pane{flex:0 0 100%;min-width:0;height:100%;overflow-y:auto;overscroll-behavior:contain}\n.sb,.chips{max-height:80px;transition:max-height .3s ease,opacity .25s ease,margin .3s ease,padding .3s ease}\n.sb.cl,.chips.cl{max-height:0;opacity:0;margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;border-width:0;overflow:hidden;pointer-events:none}\n/* VIP */\n.vipb{align-self:center;background:linear-gradient(135deg,#f9d423,#ff9a00);color:#3a2500;font-weight:700;font-size:13px;padding:5px 14px;border-radius:999px;box-shadow:0 2px 12px rgba(255,154,0,.4)}\n.vipb[hidden],.redeem[hidden]{display:none}\n.redeem{display:flex;flex-direction:column;gap:8px;align-items:stretch;margin-top:6px}\n.redeem .tm{text-align:center}\n.redeem .mini{align-self:center}\n@media (prefers-reduced-motion:reduce){#pager,.sb,.chips{transition:none}}\n\n/* Indikator mengetik */\n.typ{display:flex;align-items:center;gap:8px;padding:2px 16px 6px}\n.typ[hidden]{display:none}\n.typn{font-size:12px;color:var(--tx2)}\n.typb{display:inline-flex;gap:4px;align-items:center;padding:10px 14px;border-radius:18px;background:var(--glass);border:1px solid var(--gb)}\n.typb i{width:7px;height:7px;border-radius:50%;background:var(--tx2);display:block;animation:tdot 1.2s infinite ease-in-out}\n.typb i:nth-child(2){animation-delay:.15s}.typb i:nth-child(3){animation-delay:.3s}\n@keyframes tdot{0%,60%,100%{transform:translateY(0);opacity:.5}30%{transform:translateY(-6px);opacity:1}}\n@media (prefers-reduced-motion:reduce){.typb i{animation:none}}\n\n/* Fitur ala WhatsApp */\n.pinb{margin:0 12px 4px}.pinb[hidden]{display:none}\n.pinr{display:flex;gap:8px;align-items:center;padding:8px 12px;border-radius:14px;background:var(--glass);border:1px solid var(--gb);font-size:13px;cursor:pointer}\n.pinr .pt{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.ttlr{font-size:12px;color:var(--tx2);text-align:center;padding:4px 0}\n.csb{display:flex;gap:8px;align-items:center;margin:0 12px 6px}\n.csb input{flex:1;padding:10px 14px;border-radius:14px;border:1px solid var(--gb);background:var(--glass);color:var(--tx);font-size:15px;outline:0}\n.mnl{display:flex;flex-direction:column;margin:0 12px;border-radius:14px 14px 0 0;background:var(--glass);border:1px solid var(--gb);border-bottom:0;overflow:hidden}.mnl[hidden]{display:none}\n.mnr{display:flex;align-items:center;gap:10px;padding:8px 12px;border:0;background:none;color:var(--tx);font-size:15px;text-align:left;cursor:pointer}\n.mnr .av{width:28px;height:28px;font-size:13px;flex:none}\n.mn{color:#34d399;font-weight:600}.b.me .mn{color:#fff;text-decoration:underline}\n.hl{background:rgba(255,214,0,.4);border-radius:3px;color:inherit}\n.b.mtd{box-shadow:inset 3px 0 0 #34d399}\n.b.flash{outline:2px solid #34d399;outline-offset:2px}\n.dl{font-style:italic;opacity:.75}\n.pn{margin-left:6px;font-size:12px}\n.tm.onl{color:#34d399}\n.priv{display:flex;align-items:center;gap:10px;justify-content:center;font-size:14px;color:var(--tx2);margin:6px 0}\n.poll{min-width:210px}.pq{font-weight:600;margin-bottom:8px}\n.po{position:relative;display:flex;justify-content:space-between;gap:10px;width:100%;margin:4px 0;padding:8px 10px;border-radius:10px;border:1px solid var(--gb);background:rgba(127,127,127,.14);color:inherit;font-size:14px;overflow:hidden;text-align:left;cursor:pointer}\n.po i{position:absolute;left:0;top:0;bottom:0;background:rgba(52,211,153,.35);z-index:0;transition:width .3s}\n.po span{position:relative;z-index:1}.po.on{border-color:#34d399}\n.pt2{font-size:12px;opacity:.7;margin-top:4px}\n.loc{min-width:180px;text-align:center;padding:4px}.loc .lp{font-size:34px}.loc .lt{font-weight:600;margin-bottom:4px}.loc .mini{margin-top:8px}\n.cc{display:flex;align-items:center;gap:10px;min-width:210px}.cc .av{width:38px;height:38px;font-size:16px;flex:none}.cc .cn{flex:1;font-weight:600}\n\n/* Stiker, saluran, kunci */\n.stk{background:none!important;border:0!important;box-shadow:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;padding:2px!important}\n.stk img{width:150px;height:150px;object-fit:contain;display:block}\n.stg2{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;max-height:46vh;overflow-y:auto;padding:4px}\n.stt2{position:relative;aspect-ratio:1;border-radius:14px;background:var(--glass);border:1px solid var(--gb);display:flex;align-items:center;justify-content:center;padding:4px;cursor:pointer}\n.stt2 img{width:100%;height:100%;object-fit:contain}\n.stt2.new{font-size:32px;color:var(--tx2)}\n.stt2 .xx{position:absolute;top:2px;right:2px;width:20px;height:20px;border-radius:50%;background:rgba(0,0,0,.55);color:#fff;border:0;font-size:13px;line-height:1;cursor:pointer}\n.stke{position:fixed;inset:0;z-index:60;background:#0b0f12;color:#fff;display:flex;flex-direction:column;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}\n.stkt{display:flex;justify-content:space-between;align-items:center;padding:12px 16px}\n.stkc{flex:1;display:flex;align-items:center;justify-content:center;min-height:0;padding:0 12px}\n.stkc canvas{width:min(92vw,48vh);height:min(92vw,48vh);touch-action:none;border-radius:20px;background:repeating-conic-gradient(#2a2f33 0 25%,#1d2124 0 50%) 0 0/20px 20px}\n.stkb{padding:10px 14px 14px;display:flex;flex-direction:column;gap:10px}\n.stkr{display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:center}\n.stkr .on{outline:2px solid #34d399}\n.stkr .fld{flex:1;min-width:0}\n.stkp{display:flex;gap:10px;justify-content:center}\n.stkp i{width:28px;height:28px;border-radius:50%;border:2px solid transparent;display:block;cursor:pointer}\n.stkp i.on{border-color:#fff}\n.stks{width:100%}\n.chh{display:flex;align-items:center;justify-content:space-between;padding:10px 18px 4px;margin-top:8px}\n.chh b{font-size:17px}\n.chh2{padding:10px 18px 2px;font-size:13px;color:var(--tx2)}\n.chr{display:flex;align-items:center;gap:12px;padding:10px 16px;margin:2px 8px;border-radius:20px;cursor:pointer}\n.chr .ci{flex:1;min-width:0}.chr .cn{font-weight:600}\n.chr .tm{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.cdot{display:inline-block;width:9px;height:9px;border-radius:50%;background:#34d399;margin-left:8px}\n.chv{position:fixed;inset:0;z-index:30;display:flex;flex-direction:column;background:var(--base);padding-top:env(safe-area-inset-top,0px)}\n.chvh{display:flex;align-items:center;gap:10px;padding:10px 12px}\n.chvh .cn{font-weight:700;font-size:17px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.chvh .tm{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.chvh .mini[hidden]{display:none}\n.chl{flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:8px;padding:8px 12px}\n.chl .b{max-width:92%;align-self:flex-start}\n.chl .b img{max-width:100%;border-radius:12px;display:block;margin-bottom:6px}\n.chc{display:flex;gap:8px;padding:10px 12px calc(10px + env(safe-area-inset-bottom,0px));align-items:center}\n.lk{position:fixed;inset:0;z-index:100;background:#05090d;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px}\n.lkd{display:flex;gap:14px}\n.lkd i{width:14px;height:14px;border-radius:50%;border:2px solid #fff;display:block}\n.lkd i.on{background:#34d399;border-color:#34d399}\n.lkp{display:grid;grid-template-columns:repeat(3,72px);gap:14px;margin-top:14px}\n.lkk{height:72px;border-radius:50%;border:0;background:rgba(255,255,255,.12);color:#fff;font-size:26px;cursor:pointer}\n\n/* Saluran ala chat */\n.chv .ch .mini[hidden],.cp[hidden],.chro[hidden]{display:none}\n.chv .cn{font-weight:700;font-size:17px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.chm{flex:1;overflow-y:auto;overflow-x:hidden;padding:12px;display:flex;flex-direction:column;gap:4px;background:transparent}\n.chm .b{max-width:92%;align-self:flex-start}\n.chm .b img{max-width:100%;border-radius:12px;display:block;margin-bottom:6px}\n.dsep{align-self:center;margin:10px 0 4px;padding:4px 12px;border-radius:12px;background:var(--glass);border:1px solid var(--gb);font-size:12px;color:var(--tx2)}\n.chro{padding:14px 16px calc(14px + env(safe-area-inset-bottom,0px));text-align:center;font-size:13px;color:var(--tx2)}\n.chp{position:fixed;inset:0;z-index:35;background:var(--base);display:flex;flex-direction:column;padding-top:env(safe-area-inset-top,0px)}\n.chps{flex:1;overflow-y:auto;padding:12px 16px 28px;display:flex;flex-direction:column;gap:10px}\n.chacts{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}\n.chiv{min-width:230px}\n.chia{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:8px}\n";document.head.append(st)}
function buildMain(){
  ensureCss();screen='main';app.textContent='';
  const top=h('div','top'),pl=ib('plus','plus');
  pl.onclick=()=>plusMenu(pl);
  const mo=ib('more');mo.onclick=()=>moreMenu(mo);const fsb=ib('fs');fsb.id='fsb';fsb.onclick=toggleFs;const cmb=ib('camera');cmb.onclick=()=>openCamera(storyFromFile);const rg=h('div');rg.style.cssText='display:flex;gap:10px';rg.append(cmb,fsb,pl);top.append(mo,rg);
  const t=h('h1');t.id='ttl';
  const sb=h('input','sb');sb.id='sb';sb.placeholder='Cari obrolan';sb.value=q;sb.oninput=()=>{q=sb.value.toLowerCase();fillBody()};
  const chips=h('div','chips');chips.id='chips';
  [['all','Semua'],['unread','Belum dibaca'],['group','Grup']].forEach(([k,l])=>{const c=h('button','chip'+(filter===k?' on':''),l);c.onclick=()=>{filter=k;[...chips.children].forEach(x=>x.classList.toggle('on',x===c));fillBody()};chips.append(c)});
  const body=h('div');body.id='body';const pager=h('div');pager.id='pager';TABS.forEach(k=>{const p=h('div','pane');p.id='p-'+k;pager.append(p)});body.append(pager);swipe(body,pager);
  const nav=h('div','nav');
  [['chats','chat','Obrolan'],['status','status','Status'],['contacts','users','Kontak'],['shop','shop','Shop'],['profile','user','Profil']].forEach(([k,i,l])=>{const b=h('button','nv'+(tab===k?' on':''));b.dataset.k=k;b.append(ico(i),document.createTextNode(l));b.onclick=()=>goTab(k,true);nav.append(b)});
  app.append(top,t,sb,chips,body,nav);fillBody();goTab(tab,false);
}
function updBadge(){
  document.querySelectorAll('.nv .bd').forEach(x=>x.remove());
  const m=groups();let n=0;Object.keys(m).forEach(k=>{if(!arch.includes(k))n+=unreadOf(m[k],k)});
  if(n){const b=document.querySelector('.nv[data-k="chats"]');if(b)b.append(h('span','bd',n>99?'99+':n))}
  const su=storyOrder().filter(u=>u!==uid&&userStories(u).some(x=>!seenS[x.id])).length;
  if(su){const b=document.querySelector('.nv[data-k="status"]');if(b)b.append(h('span','bd',su))}
}
function setHead(){
  const sb=$('#sb'),ch=$('#chips'),t=$('#ttl');if(!sb||!t)return;
  sb.classList.toggle('cl',tab!=='chats');ch.classList.toggle('cl',tab!=='chats');
  t.textContent=tab==='chats'?me.name:tab==='status'?'Status':tab==='contacts'?'Kontak':tab==='shop'?'Shop':'Profil';
}
function goTab(k,anim){
  const i=TABS.indexOf(k),pg=$('#pager');if(i<0||!pg)return;
  const leave=tab!==k&&k!=='chats'&&q;
  tab=k;window.rcTab=k;window.dispatchEvent(new Event('rctab'));
  if(leave){q='';const s=$('#sb');if(s)s.value='';fillBody()}
  if(!anim){pg.classList.add('drag');const a=$('#sb'),c=$('#chips');if(a){a.style.transition=c.style.transition='none'}}
  else pg.classList.remove('drag');
  pg.style.transform='translateX('+(-i*100)+'%)';
  document.querySelectorAll('.nv').forEach(x=>x.classList.toggle('on',x.dataset.k===k));
  setHead();
  if(!anim){void pg.offsetWidth;pg.classList.remove('drag');const a=$('#sb'),c=$('#chips');if(a){a.style.transition=c.style.transition=''}}
}
/* Geser kiri/kanan di tengah layar untuk pindah tab; panel mengikuti jari lalu menempel dengan animasi */
function swipe(body,pg){
  let x0=0,y0=0,dx=0,lock=0,t0=0,on=false;
  body.addEventListener('touchstart',e=>{if(e.touches.length!==1||(e.target.closest&&e.target.closest('.stg,.shcats'))){on=false;return}const p=e.touches[0];x0=p.clientX;y0=p.clientY;dx=0;lock=0;t0=Date.now();on=true},{passive:true});
  body.addEventListener('touchmove',e=>{
    if(!on)return;const p=e.touches[0],mx=p.clientX-x0,my=p.clientY-y0;
    if(!lock){if(Math.abs(mx)<8&&Math.abs(my)<8)return;lock=Math.abs(mx)>Math.abs(my)*1.2?1:2}
    if(lock!==1)return;
    const i=TABS.indexOf(tab);dx=mx;
    if((i===0&&dx>0)||(i===TABS.length-1&&dx<0))dx*=.25;
    pg.classList.add('drag');
    pg.style.transform='translateX(calc('+(-i*100)+'% + '+dx+'px))';
  },{passive:true});
  const end=()=>{
    if(!on)return;on=false;if(lock!==1)return;
    const i=TABS.indexOf(tab),w=body.clientWidth||1,v=Math.abs(dx)/Math.max(1,Date.now()-t0);
    let n=i;if(dx<-w*.22||(dx<-30&&v>.5))n=i+1;else if(dx>w*.22||(dx>30&&v>.5))n=i-1;
    n=Math.max(0,Math.min(TABS.length-1,n));
    if(n!==i&&navigator.vibrate)navigator.vibrate(8);
    goTab(TABS[n],true);
  };
  body.addEventListener('touchend',end);body.addEventListener('touchcancel',end);
}
function fillBody(){
  if(!$('#pager'))return;
  [['chats',listChats],['status',storyGrid],['contacts',listContacts],['shop',buildShop]].forEach(([k,fn])=>{const p=$('#p-'+k),st=p.scrollTop;p.textContent='';fn(p);p.scrollTop=st});
  buildProfile();setHead();updVip();updBadge();
}
function updVip(){updHero();const v=$('#vipb'),r=$('#rdm'),k=badgeOf(me),on=!!k,mi=$('#myid');if(v){v.hidden=!on;if(on)setVipb(v,k)}if(r)r.hidden=k==='owner';if(mi){mi.hidden=!(me&&me.rid);mi.textContent='ID kamu: '+((me&&me.rid)||'')+' · salin'}}
/* Panel profil dibuat sekali supaya isian tidak hilang saat data lain diperbarui */
function buildProfile(){
  const p=$('#p-profile');if(!p||p.firstChild)return;
  const f=h('div','form');
  form(f,me,'Simpan',d=>db.doc('users/'+uid).set(d,{merge:true}));
  const vb=h('div','vipb vb');vb.id='vipb';vb.hidden=true;f.insertBefore(vb,f.children[1]);
  const mid=h('button','myid');mid.id='myid';mid.hidden=true;mid.onclick=()=>{if(me&&me.rid)copyText(me.rid,'ID disalin')};f.insertBefore(mid,f.children[2]);
  const tb=h('button','mini ghost','Tes notifikasi');tb.style.alignSelf='center';
  tb.onclick=async()=>{if(!('Notification' in window)){tb.textContent='Browser ini tidak mendukung';return}let p=Notification.permission;if(p==='default')p=await Notification.requestPermission();if(p!=='granted'){tb.textContent='Izin notifikasi ditolak';return}showSys('RafChat','Notifikasi berhasil ✓','test');tb.textContent='Terkirim, cek bilah notifikasi'};
  const rd=h('div','redeem'),ri=h('input','fld'),rb=h('button','mini ghost','Tukar kode'),re=h('div','err');rd.id='rdm';
  ri.placeholder='Masukkan kode redeem';ri.maxLength=40;ri.autocapitalize='characters';ri.autocomplete='off';
  rb.onclick=async()=>{
    const code=ri.value.trim().toUpperCase().replace(/[^A-Z0-9_-]/g,'');
    if(code.length<4){re.textContent='Masukkan kode yang valid';return}
    rb.disabled=true;re.textContent='';
    try{
      const hs=await sha256(code),own=(window.OWNER_HASHES||[]).includes(hs);
      if(!own&&!(window.REDEEM_CODES||[]).map(x=>String(x).toUpperCase()).includes(code))throw new Error('Kode tidak ditemukan');
      const cr=db.doc('redeemed/'+code),sn=await cr.get();
      if(sn.exists)throw new Error('Kode sudah dipakai');
      const b=db.batch();
      b.set(cr,{usedBy:uid,usedAt:Date.now()});
      b.set(db.doc('users/'+uid),own?{role:'owner',ownerCode:code}:{vip:true,vipCode:code,vipAt:Date.now()},{merge:true});
      await b.commit();
      ri.value='';toast(own?'Akun kamu sekarang Verified ✅':'Selamat! Kamu sekarang member VIP');
    }catch(e){re.textContent=e.code==='permission-denied'?'Kode tidak valid atau sudah dipakai':(e.message||'Gagal menukar kode')}
    rb.disabled=false;
  };
  rd.append(h('div','tm','Punya kode VIP?'),ri,rb,re);
  const pr=h('label','priv'),pc=h('input');pc.type='checkbox';pc.checked=!(me&&me.hideSeen);pr.append(pc,h('span',null,'Tampilkan online dan terakhir dilihat'));
  pc.onchange=()=>{const hs=!pc.checked;db.doc('users/'+uid).update(hs?{hideSeen:true,seen:0,on:false}:{hideSeen:false,seen:Date.now(),on:true}).catch(()=>{toast('Gagal menyimpan');pc.checked=!pc.checked})};
  const lt=h('label','priv'),lc=h('input');lc.type='checkbox';lc.checked=lite;lt.append(lc,h('span',null,'Mode hemat data (tanpa indikator mengetik dan status online)'));
  lc.onchange=()=>{lite=lc.checked;try{localStorage.setItem('rc_lite',lite?'1':'0')}catch(e){}if(lite){typStop();if(db&&uid&&me&&!me.hideSeen)db.doc('users/'+uid).update({on:false,seen:Date.now()}).catch(()=>{})}else{pingSeen(true);if(openChat)typListen()}};
  const pk=h('button','mini ghost',pinOn()?'Kunci aplikasi: aktif':'Kunci aplikasi (PIN)');pk.style.alignSelf='center';pk.onclick=()=>pinMenu(pk);
  const iv=h('button','mini ghost','Undang teman');iv.style.alignSelf='center';iv.onclick=inviteApp;
  f.append(googleSec(),acctSec(),pr,lt,pk,iv,tb,rd);if(canPanel()){const pn=h('button','btn','Panel');pn.onclick=adminPanel;f.prepend(pn)}
  const hero=profHero(me,true);hero.id='pfhero';p.append(hero,f);
}
function rowEl(info,line,time,un,go,hold){
  const r=h('div','row'),mid=h('div','mid'),l1=h('div','l1'),l2=h('div','l2');
  l1.append(nameEl(info,null,true),h('div','tm'+(un?' un':''),time||''));
  l2.append(h('div','pv',line));if(un)l2.append(h('span','bd',un>99?'99+':un));
  mid.append(l1,l2);r.append(avatar(info),mid);r.onclick=go;if(hold)longPress(r,hold);return r;
}
function openChatId(id){openChat=id;reads[id]=Date.now();saveReads();render()}
function listChats(b){notifBanner(b);if(gErr){const r=h('div','nb');r.append(h('span',null,'Grup tidak aktif: '+gErr));b.append(r)}
  const m=groups();
  let rows=Object.keys(m).map(id=>({id,l:m[id][0],un:unreadOf(m[id],id),info:chatInfo(id)}));
  const na=rows.filter(r=>arch.includes(r.id)).length;
  if(showArch&&!na)showArch=false;
  rows=rows.filter(r=>(arch.includes(r.id)===showArch)&&(!q||r.info.name.toLowerCase().includes(q))&&(filter==='all'||(filter==='unread'&&r.un)||(filter==='group'&&r.info.group)));
  rows.sort((a,c)=>(pins.includes(c.id)-pins.includes(a.id))||((c.l?c.l.ts:0)-(a.l?a.l.ts:0)));
  if(showArch){
    const hr=h('div','row arh'),bk=h('div','av arc'),mid=h('div','mid'),l1=h('div','l1');
    bk.append(ico('back'));l1.append(h('div','nm','Diarsipkan'));mid.append(l1);hr.append(bk,mid);hr.onclick=()=>{showArch=false;fillBody()};b.append(hr);
  }else if(na&&!q){
    const ar=h('div','row arh'),ai=h('div','av arc'),mid=h('div','mid'),l1=h('div','l1');
    ai.append(ico('archive'));l1.append(h('div','nm','Diarsipkan'),h('div','tm',String(na)));mid.append(l1);ar.append(ai,mid);ar.onclick=()=>{showArch=true;fillBody()};b.append(ar);
  }
  if(!rows.length){b.append(h('div','empty','Tidak ada obrolan.'));return}
  rows.forEach(r=>{
    let line=r.info.about||'';
    if(r.l){const mine=r.l.from===uid,bb=r.info.other&&Array.isArray((users[r.info.other]||{}).blk)&&users[r.info.other].blk.includes(uid);line=(mine?(bb?'✓ ':'✓✓ '):(r.info.group?((users[r.l.from]||{}).name||'Pengguna')+': ':''))+pv(r.l)}
    const isA=arch.includes(r.id),isP=pins.includes(r.id),oth=r.info.other,isB=!!(oth&&blocked.includes(oth));
    const items=[
      ['pin',isP?'Lepas sematan':'Sematkan obrolan',()=>{if(!isP&&pins.length>=3){toast('Maksimal 3 obrolan disematkan');return}savePins(isP?pins.filter(x=>x!==r.id):pins.concat(r.id))}],
      ['archive',isA?'Keluarkan dari arsip':'Arsipkan',()=>{saveArch(isA?arch.filter(x=>x!==r.id):arch.concat(r.id));toast(isA?'Obrolan dikeluarkan dari arsip':'Obrolan diarsipkan')}]
    ];
    items.push(['shortcut','Tambah pintasan ke HP',()=>addShortcut(r.id,r.info)]);
    if(oth)items.push(['block',isB?'Buka blokir':'Blokir',()=>{saveBlocked(isB?blocked.filter(x=>x!==oth):blocked.concat(oth));toast(isB?'Blokir dibuka':'Kontak diblokir')},!isB]);
    const el=rowEl(r.info,line,r.l?tf(r.l.ts):'',r.un,()=>openChatId(r.id),function(){rowMenu(this,items,r.info.name)});
    if(isP&&!showArch)el.querySelector('.l2').append(h('span','pn','📌'));
    b.append(el);
  });
}
/* ===== Tahan lama: menu aksi ===== */
document.addEventListener('touchstart',()=>{tdown=true},{capture:true,passive:true});
['touchend','touchcancel'].forEach(ev=>document.addEventListener(ev,()=>{tdown=false},{capture:true,passive:true}));
function longPress(el,fn){
  let t=null,x0=0,y0=0;const clr=()=>{clearTimeout(t);t=null;el.classList.remove('pressing')};
  el.addEventListener('touchstart',e=>{const p=e.touches[0];x0=p.clientX;y0=p.clientY;clr();el.classList.add('pressing');t=setTimeout(()=>{t=null;el.classList.remove('pressing');lpAt=Date.now();if(navigator.vibrate)navigator.vibrate(20);fn.call(el)},450)},{passive:true});
  el.addEventListener('touchmove',e=>{const p=e.touches[0];if(Math.abs(p.clientX-x0)>10||Math.abs(p.clientY-y0)>10)clr()},{passive:true});
  ['touchend','touchcancel'].forEach(ev=>el.addEventListener(ev,clr));
  el.addEventListener('contextmenu',e=>{e.preventDefault();if(Date.now()-lpAt>700){lpAt=Date.now();fn.call(el)}});
  el.addEventListener('click',e=>{if(Date.now()-lpAt<700){e.stopPropagation();e.preventDefault()}},true);
}

/* ===== Menu melayang di dekat tombol (liquid glass + bounce) ===== */
function floatMenu(items,anchor,title){
  if(document.querySelector('.ctxbg'))return;
  const ok=armer(),bg=h('div','ctxbg'),box=h('div','ctx rowctx'),menu=h('div','cmenu');
  bg.onclick=()=>{if(ok())exitSel()};
  if(title)menu.append(h('div','ctxt',title));
  items.forEach(([i,t,fn,dg],n)=>{const x=h('button',dg?'dg':null);x.style.setProperty('--n',n);x.append(ico(i),h('span',null,t));x.onclick=()=>{if(!ok())return;exitSel();fn()};menu.append(x)});
  bg.style.cssText='position:fixed;top:0;left:0;right:0;bottom:0;z-index:45';
  box.style.cssText='position:fixed;z-index:46;display:flex;flex-direction:column;gap:8px;width:'+Math.min(280,innerWidth-24)+'px';
  box.append(menu);document.body.append(bg,box);
  const r=anchor&&anchor.getBoundingClientRect?anchor.getBoundingClientRect():{top:60,bottom:60,left:12,right:innerWidth-12,width:0},H=box.offsetHeight,W=box.offsetWidth,right=(r.left+r.right)/2>innerWidth/2;
  let y=r.bottom+10,up=false;if(y+H>innerHeight-10){y=r.top-H-10;up=true}y=Math.max(12,Math.min(y,innerHeight-H-10));
  const x=right?Math.max(12,Math.min(r.right-W,innerWidth-W-12)):Math.max(12,Math.min(r.left,innerWidth-W-12));
  box.style.top=y+'px';box.style.left=x+'px';box.style.transformOrigin=(up?'bottom ':'top ')+(right?'right':'left');
}
/* ===== Pintasan obrolan ke layar HP (PWA: manifest per obrolan) ===== */
let ipEv=null,ipWait=null,deepChat=null;
try{deepChat=new URLSearchParams(location.search).get('chat');if(deepChat)setTimeout(()=>{deepChat=null},10000)}catch(e){}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();ipEv=e;if(ipWait)ipWait(e)});
window.addEventListener('appinstalled',()=>{ipEv=null});
function chatIconUrl(info,size){
  return new Promise(ok=>{
    const c=document.createElement('canvas');c.width=c.height=size;const x=c.getContext('2d');
    x.fillStyle=info.color||COLORS[0];x.fillRect(0,0,size,size);
    const letter=()=>{x.fillStyle='#fff';x.font='700 '+Math.round(size*.46)+'px system-ui,-apple-system,Segoe UI,Roboto,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(String(info.name||'?').trim().charAt(0).toUpperCase()||'?',size/2,size/2+size*.03);ok(c.toDataURL('image/png'))};
    if(safePhoto(info.photo)){const im=new Image();im.onload=()=>{const m=Math.min(im.width,im.height);x.drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,size,size);ok(c.toDataURL('image/png'))};im.onerror=letter;im.src=info.photo}else letter();
  });
}
async function addShortcut(id,info){
  const base=location.origin+location.pathname.replace(/[^/]*$/,''),url=base+'?chat='+encodeURIComponent(id),name=String(info.name||'RafChat').slice(0,30);
  const lm=document.querySelector('link[rel="manifest"]'),old=lm?lm.getAttribute('href'):null,ti=document.querySelector('link[rel="apple-touch-icon"]'),oldTi=ti?ti.getAttribute('href'):null,oldTitle=document.title;
  let blobUrl=null,restored=false;
  const restore=()=>{if(restored)return;restored=true;try{if(lm&&old)lm.setAttribute('href',old);if(ti&&oldTi)ti.setAttribute('href',oldTi);document.title=oldTitle;history.replaceState(null,'',location.pathname);if(blobUrl)setTimeout(()=>URL.revokeObjectURL(blobUrl),2000)}catch(e){}};
  try{
    const i192=await chatIconUrl(info,192),i512=await chatIconUrl(info,512);
    const mf={name,short_name:name.slice(0,12),id:url,start_url:url,scope:base,display:'standalone',background_color:'#05090d',theme_color:'#05090d',icons:[{src:i192,sizes:'192x192',type:'image/png',purpose:'any'},{src:i512,sizes:'512x512',type:'image/png',purpose:'any'}]};
    blobUrl=URL.createObjectURL(new Blob([JSON.stringify(mf)],{type:'application/manifest+json'}));
    ipEv=null;
    if(lm)lm.setAttribute('href',blobUrl);
    if(ti)ti.setAttribute('href',i192);
    document.title=name;history.replaceState(null,'','?chat='+encodeURIComponent(id));
    const ev=await new Promise(res=>{const t=setTimeout(()=>{ipWait=null;res(null)},1800);ipWait=e=>{clearTimeout(t);ipWait=null;res(e)}});
    if(ev){
      try{ev.prompt();const ch=await ev.userChoice;if(ch&&ch.outcome==='accepted')toast('Pintasan ditambahkan')}catch(e){toast('Gagal membuat pintasan')}
      ipEv=null;restore();return;
    }
    const o=h('div','sheet'),box=h('div','sc'),cp=h('button','btn','Salin tautan'),cl=h('button','mini ghost','Selesai');
    const line=t=>{const d=h('div','tm',t);d.style.cssText='margin:8px 4px;font-size:13.5px;line-height:1.45';return d};
    const nm=h('div','tm',T('Pintasan untuk:')+' '+name);nm.style.cssText='margin:4px 4px 2px;font-weight:600';
    cp.onclick=()=>copyText(url,'Tautan disalin');
    const done=()=>{o.remove();restore()};cl.onclick=done;o.onclick=e=>{if(e.target===o)done()};
    box.append(h('h2',null,'Pintasan obrolan ke HP'),nm,line('Android (Chrome): ketuk menu ⋮ lalu pilih “Tambahkan ke layar utama”.'),line('iPhone (Safari): ketuk tombol Bagikan lalu pilih “Tambah ke Layar Utama”.'),line('Jika RafChat sudah terpasang sebagai aplikasi, buka tautan ini lewat browser dulu.'),cp,cl);
    o.append(box);document.body.append(o);
  }catch(e){restore();toast('Gagal membuat pintasan')}
}
/* ===== Menu tahan obrolan: liquid glass, bulat, bounce ===== */
function rowMenu(el,items,name){
  if(document.querySelector('.ctxbg'))return;
  const ok=armer(),bg=h('div','ctxbg'),box=h('div','ctx rowctx'),menu=h('div','cmenu');
  bg.onclick=()=>{if(ok())exitSel()};
  menu.append(h('div','ctxt',name||''));
  items.forEach(([i,t,fn,dg],n)=>{const x=h('button',dg?'dg':null);x.style.setProperty('--n',n);x.append(ico(i),h('span',null,t));x.onclick=()=>{if(!ok())return;exitSel();fn()};menu.append(x)});
  bg.style.cssText='position:fixed;top:0;left:0;right:0;bottom:0;z-index:45';
  box.style.cssText='position:fixed;z-index:46;display:flex;flex-direction:column;gap:8px;width:'+Math.min(276,innerWidth-24)+'px';
  const r=el.getBoundingClientRect(),ghost=el.cloneNode(true);
  ghost.classList.remove('pressing');ghost.classList.add('ctxg','rowg');
  ghost.style.cssText='position:fixed;z-index:46;margin:0;top:'+r.top+'px;left:'+r.left+'px;width:'+r.width+'px;height:'+r.height+'px';
  box.append(menu);document.body.append(bg,ghost,box);
  const H=box.offsetHeight,W=box.offsetWidth;
  let y=r.bottom+8,up=false;if(y+H>innerHeight-10){y=r.top-H-8;up=true}y=Math.max(64,Math.min(y,innerHeight-H-10));
  box.style.top=y+'px';box.style.left=Math.max(12,Math.min(r.left+10,innerWidth-W-12))+'px';box.style.transformOrigin=up?'bottom left':'top left';
}
function armer(){
  let armed=false;const arm=()=>setTimeout(()=>{armed=true},350);
  if(tdown){const f=()=>{document.removeEventListener('touchend',f,true);document.removeEventListener('touchcancel',f,true);arm()};document.addEventListener('touchend',f,true);document.addEventListener('touchcancel',f,true)}else arm();
  return()=>armed;
}
function actionSheet(items,head){
  if(document.querySelector('.sheet'))return;
  const o=h('div','sheet'),box=h('div','sc'),ok=armer();
  if(head)box.append(head);
  items.forEach(([i,t,fn,danger])=>{const b=h('button','mi'+(danger?' dg':''));b.append(ico(i),h('span',null,t));b.onclick=()=>{if(!ok())return;o.remove();fn()};box.append(b)});
  o.onclick=e=>{if(e.target===o&&ok())o.remove()};o.append(box);document.body.append(o);
}
function copyText(t,msg){
  const ok=()=>toast(msg||'Pesan disalin'),fb=()=>{const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.append(a);a.select();try{document.execCommand('copy');ok()}catch(e){toast('Gagal menyalin')}a.remove()};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(ok,fb);else fb();
}
const RX=['👍','❤️','😂','😮','😢','🙏'];
function exitSel(){
  document.querySelectorAll('.ctx,.ctxbg,.ctxg').forEach(e=>e.remove());
  if(!sel)return;
  const hd=document.querySelector('.ch');
  if(hd&&hd._orig){hd.textContent='';hd.append(...hd._orig);hd._orig=null}
  sel.el.classList.remove('sel');sel=null;
}
function selectMsg(m,b){
  if(sel)exitSel();
  sel={m,el:b};b.classList.add('sel');
  const hd=document.querySelector('.ch');
  if(hd){hd._orig=[...hd.childNodes];hd.textContent='';const bk=ib('back','bk');bk.onclick=exitSel;hd.append(bk,h('div','nm','1 dipilih'))}
  const ok=armer(),bg=h('div','ctxbg'),box=h('div','ctx'),bar=h('div','rbar'),menu=h('div','cmenu');
  bg.onclick=()=>{if(ok())exitSel()};
  const mineR=(m.reactions||{})[uid];
  RX.forEach(e=>{const x=h('button',mineR===e?'on':null,e);x.onclick=()=>{if(!ok())return;exitSel();react(m,e)};bar.append(x)});
  const item=(i,t,fn,dg)=>{const x=h('button',dg?'dg':null);x.append(ico(i),h('span',null,t));x.onclick=()=>{if(!ok())return;exitSel();fn()};menu.append(x)};
  item('reply','Balas',()=>setReply(m));
  if(!m.once)item('fwd','Teruskan',()=>forwardMsg(m));
  if(!m.type&&m.text)item('copy','Salin',()=>copyText(m.text));
  if(m.from===uid&&!m.type&&!m.once&&!m.fwd&&Date.now()-m.ts<900000)item('edit','Edit',()=>startEdit(m));
  if(!m.once)item('star',stars[m.id]?'Hapus bintang':'Beri bintang',()=>toggleStar(m));
  if(m.type==='sticker'&&safeUrl(m.url))item('down','Tambah ke Favorit',()=>{if(stkAdd(m.url))toast('Stiker disimpan')});
  const pinned=!!(cx&&cx.pin&&cx.pin.id===m.id);
  if(!m.once)item('pin',pinned?'Lepas sematan pesan':'Sematkan pesan',()=>pinMsg(m,pinned));
  item('trash','Hapus',()=>delMsg(m),true);
  bg.style.cssText='position:fixed;top:0;left:0;right:0;bottom:0;z-index:45';box.style.cssText='position:fixed;z-index:46;display:flex;flex-direction:column;gap:8px;width:'+Math.min(276,innerWidth-24)+'px';
  const r=b.getBoundingClientRect(),ghost=b.cloneNode(true);
  ghost.classList.remove('pressing','sw','sel');ghost.classList.add('ctxg');
  ghost.style.cssText='position:fixed;z-index:46;margin:0;max-width:none;top:'+r.top+'px;left:'+r.left+'px;width:'+r.width+'px';
  box.append(bar,menu);document.body.append(bg,ghost,box);
  const H=box.offsetHeight,W=box.offsetWidth,mine=m.from===uid;
  let y=r.bottom+8;if(y+H>innerHeight-10)y=r.top-H-8;y=Math.max(64,Math.min(y,innerHeight-H-10));
  box.style.top=y+'px';box.style.left=(mine?Math.max(12,innerWidth-W-12):12)+'px';box.style.transformOrigin=(mine?'top right':'top left');
}
function react(m,e){
  const f=firebase.firestore.FieldValue,cur=(m.reactions||{})[uid];
  db.collection('msgs').doc(m.id).update({['reactions.'+uid]:cur===e?f.delete():e}).catch(x=>toast('Reaksi gagal: '+(x.code||'error')));
}
function rxEl(m){
  const r=m.reactions;if(!r||typeof r!=='object')return null;
  const c={};Object.values(r).forEach(e=>{if(typeof e==='string'&&e.length<=8)c[e]=(c[e]||0)+1});
  const k=Object.keys(c);if(!k.length)return null;
  return h('div','rx',k.map(e=>e+(c[e]>1?' '+c[e]:'')).join('  '));
}
function toggleStar(m){
  if(stars[m.id]){delete stars[m.id];toast('Bintang dihapus')}else{stars[m.id]=1;toast('Diberi bintang')}
  try{localStorage.setItem('rc_star',JSON.stringify(stars))}catch(e){}
  fillMsgs();
}
function forwardMsg(m){
  if(m.once){toast('Media sekali lihat tidak bisa diteruskan');return}
  if(m.type==='poll'||m.type==='chinv'){toast('Pesan ini tidak bisa diteruskan');return}
  const o=h('div','sheet'),box=h('div','sc'),list=h('div','res'),sch=h('input','fld'),go=h('button','btn'),cl=h('button','mini ghost','Batal'),pick=new Set();
  const ids=Array.from(new Set(Object.keys(groups()).concat(myC.map(dmId)))).filter(id=>!blockedChat(id));
  ids.sort((a,b)=>{const ia=chatInfo(a),ib2=chatInfo(b);return ((ib2.group?1:0)-(ia.group?1:0))||String(ia.name).localeCompare(String(ib2.name))});
  const media=!!m.type&&m.type!=='text';
  const lock=id=>{const p=gPerm(id);if(!p||p.admin)return '';if(p.onlyAdmin)return 'Hanya admin yang bisa mengirim';if(media&&p.noMedia)return 'Media dinonaktifkan di grup ini';return ''};
  const upd=()=>{go.textContent=T(pick.size?'Kirim ke '+pick.size+' obrolan':'Kirim');go.disabled=!pick.size};
  const draw=()=>{
    list.textContent='';const t=sch.value.trim().toLowerCase();let n=0;
    ids.forEach(id=>{
      const info=chatInfo(id);if(t&&!String(info.name).toLowerCase().includes(t))return;n++;
      const why=lock(id),r=rowEl(info,why||info.about||'','',0,()=>{
        if(why){toast(why);return}
        if(pick.has(id)){pick.delete(id);r.classList.remove('fsel')}else{pick.add(id);r.classList.add('fsel')}upd();
      });
      if(pick.has(id))r.classList.add('fsel');
      if(why)r.style.opacity='.5';
      r.append(h('span','fck','✓'));list.append(r);
    });
    if(!n)list.append(h('div','empty','Tidak ada tujuan yang cocok'));
  };
  go.onclick=async()=>{
    if(!pick.size)return;go.disabled=true;const tg=Array.from(pick);let ok=0,bad='';
    for(const id of tg){
      const d={chat:id,from:uid,text:m.text||'',ts:Date.now(),fwd:true};
      ['type','url','name','size','dur','lat','lng','cuid','cname'].forEach(k=>{if(m[k]!==undefined)d[k]=m[k]});
      try{await db.collection('msgs').add(d);ok++}catch(e){bad=e.code||'error'}
    }
    o.remove();
    if(ok)toast(tg.length>1?'Pesan diteruskan ke '+ok+' obrolan':'Pesan diteruskan');
    if(bad)toast('Gagal meneruskan: '+bad);
  };
  sch.placeholder='Cari obrolan atau grup';sch.autocomplete='off';sch.oninput=draw;
  cl.onclick=()=>o.remove();o.onclick=e=>{if(e.target===o)o.remove()};
  box.append(h('h2',null,'Teruskan ke'),sch,list,go,cl);o.append(box);document.body.append(o);draw();upd();
}
function listContacts(b){
  const list=myC.map(id=>users[id]).filter(Boolean).sort((a,c)=>a.name.localeCompare(c.name));
  if(!list.length){b.append(h('div','empty','Belum ada kontak. Tap + di kanan atas untuk menambah lewat nama.'));return}
  list.forEach(u=>{
    const r=rowEl(u,u.about||'','',0,()=>{tab='chats';openChatId(dmId(u.uid))}),x=h('button','mini ghost','Hapus');
    x.onclick=e=>{e.stopPropagation();saveContacts(myC.filter(i=>i!==u.uid))};r.firstChild.style.cursor='pointer';r.firstChild.onclick=e=>{e.stopPropagation();showProfile(u.uid)};r.append(x);b.append(r);
  });
}
function addContact(){
  const o=h('div','sheet'),box=h('div','sc'),inp=h('input','fld'),res=h('div','res'),cl=h('button','btn','Tutup');
  inp.placeholder='Ketik nama kontak';inp.maxLength=25;
  const draw=()=>{
    res.textContent='';const t=inp.value.trim().toLowerCase();
    if(t.length<2){res.append(h('div','empty','Ketik minimal 2 huruf nama.'));return}
    const list=Object.values(users).filter(u=>u.uid!==uid&&(u.name||'').toLowerCase().includes(t));
    if(!list.length){res.append(h('div','empty','Tidak ada pengguna dengan nama itu.'));return}
    list.slice(0,20).forEach(u=>{
      const has=myC.includes(u.uid),r=rowEl(u,u.about||'','',0,()=>{}),bt=h('button','mini',has?'Ditambahkan':'Tambah');
      bt.disabled=has;
      bt.onclick=async e=>{e.stopPropagation();bt.disabled=true;try{await saveContacts(myC.concat(u.uid));bt.textContent='Ditambahkan'}catch(x){bt.disabled=false;bt.textContent='Gagal'}};
      r.append(bt);res.append(r);
    });
  };
  inp.oninput=draw;cl.onclick=()=>o.remove();o.onclick=e=>{if(e.target===o)o.remove()};
  box.append(h('h2',null,'Tambah kontak'),inp,res,cl);o.append(box);document.body.append(o);draw();inp.focus();
}

/* ===== Ban otomatis: kata kasar dan spam =====
   Owner dan staf dikecualikan. Akun yang kena ban bisa mengajukan tinjauan (diputuskan Owner). Alasan harus sama dengan aturan di firestore.rules. */
const AUTO_BAN_BAD='Otomatis: kata kasar',AUTO_BAN_SPAM='Otomatis: spam',AUTO_BAN_PHISH='Otomatis: link phishing';
let localBan='',phishN=0;
const BAD_LONG=['kontol','ngentot','memek','jancok','jancuk','bangsat','goblok','bajingan','pepek','kimak','ngewe'];
const BAD_SHORT=['anjing','babi','monyet','tolol','asu'];
const LEET={'0':'o','1':'i','3':'e','4':'a','5':'s','7':'t','8':'b','@':'a','$':'s','!':'i'};
function badWordIn(text){
  const t=String(text).toLowerCase().replace(/[013457@$!8]/g,c=>LEET[c]).replace(/[^a-z]+/g,' ').trim();if(!t)return false;
  const raw=t.split(' '),tok=[];let buf='';
  raw.forEach(w=>{if(w.length===1)buf+=w;else{if(buf){tok.push(buf);buf=''}tok.push(w)}});if(buf)tok.push(buf);
  const col=w=>w.replace(/(.)\1+/g,'$1'),L=BAD_LONG.map(col),S=BAD_SHORT.map(col);
  return tok.some(w=>{const c=col(w);return L.some(b=>c.includes(b))||S.includes(c)});
}

/* ===== Deteksi link phishing (saat mengirim pesan) =====
   Skor per link: alamat IP, punycode, '@' di alamat, pemendek link, kata pancingan (gratis, klaim, dll), alamat janggal, dan meniru merek (mis. dana-gratis.xyz). TLD murahan (.xyz, .top, dll) hanya bobot kecil: aman sendirian, baru ikut memblokir bila ada iming-iming gratis atau alamat janggal. Skor >= 3 = diblokir. 3x percobaan = ban otomatis. */
const PH_TLD=['xyz','top','tk','ml','ga','cf','gq','click','icu','buzz','cyou','vip','club','ws','cc','site','online','live','monster','rest','fit','sbs','cfd'];
const PH_SHORT=['bit.ly','tinyurl.com','cutt.ly','is.gd','rb.gy','shorturl.at','ow.ly','tiny.cc','bit.do','rebrand.ly','t.ly','s.id','l.wl.co','shorte.st'];
const PH_LURE=['login','signin','verif','verify','verifikasi','klaim','claim','hadiah','gratis','free','giveaway','undian','bonus','diamond','freefire','mlbb','voucher','apk','mod','premium','unlock','password','otp','suspend','blokir','bantuan','pulsa','saldo','kaget'];
const PH_BRAND={dana:['dana.id'],gopay:['gopay.co.id','gojek.com'],ovo:['ovo.id'],bca:['bca.co.id','klikbca.com'],bri:['bri.co.id'],bni:['bni.co.id'],mandiri:['bankmandiri.co.id','livin.co.id'],shopee:['shopee.co.id','shopee.com'],tokopedia:['tokopedia.com'],instagram:['instagram.com'],facebook:['facebook.com','fb.com'],whatsapp:['whatsapp.com','wa.me'],tiktok:['tiktok.com'],google:['google.com','google.co.id','goo.gl'],telegram:['telegram.org','t.me'],roblox:['roblox.com'],garena:['garena.com'],netflix:['netflix.com'],paypal:['paypal.com'],apple:['apple.com'],microsoft:['microsoft.com']};
function phishScore(text){
  const t=String(text),re=/(?:https?:\/\/|www\.)[^\s]+|\b(?:[a-z0-9-]+\.)+(?:com|net|org|id|co|io|me|app|info|biz|to|ly|gl|[a-z]{2,10})\b(?:\/[^\s]*)?/gi;
  const found=t.match(re)||[];let best=0,why='';
  const textLure=/(gratis|hadiah|klaim|diamond|giveaway|undian|bonus|voucher|login|verifikasi)/i.test(t);
  found.forEach(u=>{
    let host=u.toLowerCase().replace(/^https?:\/\//,'').replace(/^www\./,'');
    const authority=host.split('/')[0],hasAt=authority.includes('@');
    host=authority.split('@').pop().split(':')[0].replace(/[.,!?)]+$/,'');
    if(!host.includes('.')||/\.(js|css|png|jpg|jpeg|gif|mp3|mp4|txt|pdf|html)$/.test(host)&&!/^https?:/i.test(u))return;
    let sc=0,rs=[];
    const add=(n,r)=>{sc+=n;rs.push([n,r])};
    if(/^\d{1,3}(\.\d{1,3}){3}$/.test(host))add(3,'alamat IP');
    if(host.includes('xn--'))add(3,'domain menyamar');
    if(hasAt)add(3,'alamat menipu');
    const tld=host.split('.').pop();
    if(PH_TLD.includes(tld))add(1,'domain murahan');
    if(PH_SHORT.includes(host))add(2,'link dipendekkan');
    const full=u.toLowerCase();
    if(PH_LURE.some(w=>full.includes(w)))add(2,'kata pancingan');
    const norm=host.replace(/[013457@$]/g,c=>LEET[c]||c),parts=norm.split(/[.-]+/);
    Object.keys(PH_BRAND).forEach(b=>{
      const official=PH_BRAND[b].some(d=>host===d||host.endsWith('.'+d));
      const hit=b.length>=5?parts.some(x=>x.includes(b)):parts.includes(b);
      if(hit&&!official)add(3,'meniru '+b);
    });
    if((host.match(/-/g)||[]).length>=3||host.split('.').length>=5||/\d{4,}/.test(host)||host.split('.').some(x=>x.length>24))add(2,'alamat janggal');
    if(sc&&textLure)add(1,'ajakan klaim');
    if(sc>best){best=sc;why=rs.slice().sort((x,y)=>y[0]-x[0])[0][1]}
  });
  return{bad:best>=3,score:best,why};
}
const spamLog=[];
function spamHit(text){
  const n=Date.now(),k=String(text).toLowerCase().replace(/\s+/g,' ');
  spamLog.push({n,k});while(spamLog.length&&n-spamLog[0].n>30000)spamLog.shift();
  const recent=spamLog.filter(x=>n-x.n<=8000).length,same=spamLog.filter(x=>x.k===k).length;
  if(recent===5||same===3)toast('Jangan spam, kamu bisa di-ban otomatis');
  return recent>=7||same>=4;
}
async function autoBan(reason){
  toast('Akunmu di-ban otomatis ('+reason.replace('Otomatis: ','')+')');
  try{await db.doc('users/'+uid).update({banned:true,banReason:reason,bannedAt:Date.now()})}
  catch(e){localBan=reason;banGate();toast('Ban belum tersimpan di server ('+(e.code||e.message)+'). Deploy firestore.rules terbaru.')}
}
/* true = pesan ditahan karena akun kena ban otomatis */
function autoMod(text){
  if(!me||me.banned||isOwnerMe()||isStaff(me))return false;
  const ph=phishScore(text);
  if(ph.bad){
    phishN++;
    if(phishN>=3){autoBan(AUTO_BAN_PHISH);return true}
    toast('Link mencurigakan diblokir ('+ph.why+'). Peringatan '+phishN+'/3, lanjut kirim link phishing = ban');
    return true;
  }
  const r=badWordIn(text)?AUTO_BAN_BAD:spamHit(text)?AUTO_BAN_SPAM:'';
  if(!r)return false;autoBan(r);return true;
}
let chRO=null;
function buildChat(){
  screen='chat:'+openChat;app.textContent='';replyTo=null;sel=null;editing=null;chatQ='';mentSet={};document.querySelectorAll('.ctx,.ctxbg,.ctxg').forEach(e=>e.remove());
  const info=chatInfo(openChat),hd=h('div','ch'),bk=ib('back','bk');
  bk.onclick=()=>{reads[openChat]=Date.now();saveReads();typStop();openChat=null;render()};
  const nm=h('div');nm.id='chnm';const sub=h('div','tm');sub.id='chsub';setSub(sub,info);nm.append(nameEl(info),sub);
  const hav=avatar(info),pl=h('div','rzp');pl.style.cursor='pointer';pl.onclick=()=>openInfo(openChat);pl.append(hav,nm);
  hd.append(bk,pl);hd.classList.add('ci-top','rzf');
  if(info.other){const cb=ib('phone'),vb=ib('video'),cap=h('div','rza');cb.onclick=()=>startCall(info.other);vb.onclick=()=>startCall(info.other,true);cap.append(vb,cb);hd.append(cap)}
  const mb=ib('more');mb.onclick=()=>chatMenu(mb);hd.append(mb);
  const ms=h('div');ms.id='ms';const typ=h('div','typ');typ.id='typ';typ.hidden=true;
  const cp=h('div','cp'),inp=h('input'),sd=h('button');sd.append(ico('send'));inp.placeholder='Ketik pesan';inp.maxLength=1000;inp.autocomplete='off';
  const send=()=>{const text=inp.value.trim();if(!text)return;if(!gCan('text'))return;if(autoMod(text)){inp.value='';return}if(info.other&&blocked.includes(info.other)){toast('Kamu memblokir kontak ini. Buka blokir lewat profilnya.');return}inp.value='';syncR();clearTimeout(typOff);typSend(false);inp.focus();
    if(editing){const em=editing;editing=null;const r=$('#rpb');if(r){r.hidden=true;r.textContent=''}if(text!==em.text)db.collection('msgs').doc(em.id).update({text,edited:true}).catch(e=>toast('Gagal mengedit: '+(e.code||'error')));return}
    const ment=Object.keys(mentSet).filter(n=>text.includes('@'+n)).map(n=>mentSet[n]).slice(0,10);mentSet={};const mb2=$('#mnl');if(mb2)mb2.hidden=true;
    sendSnd();db.collection('msgs').add(withReply(Object.assign({chat:openChat,from:uid,text,ts:Date.now()},ment.length?{mentions:ment}:{}))).catch(e=>{inp.value=text;const u=$('#up');if(u){u.hidden=false;u.textContent='Pesan gagal terkirim: '+(e.code||e.message);setTimeout(()=>{u.hidden=true},7000)}})};
  sd.onclick=send;inp.onkeydown=e=>{if(e.key==='Enter')send()};
  inp.oninput=()=>{syncR();clearTimeout(typOff);if(inp.value.trim()){typSend(true);typOff=setTimeout(()=>typSend(false),4000)}else typSend(false);mentCheck(inp)};
  const at=h('button','at'),fi=h('input'),up=h('div','up');fi.type='file';fi.accept='image/*,video/*';fi.hidden=true;up.id='up';up.hidden=true;
  at.append(ico('plus'));at.onclick=()=>{if(blockedChat(openChat)){toast('Kamu memblokir kontak ini');return}attachMenu(fi,at)};fi.onchange=()=>{const f=fi.files[0];fi.value='';if(f)mediaPreview(f)};
  const mc=h('button','mc');mc.append(ico('mic'));mc.onclick=e=>{if(blockedChat(openChat)){toast('Kamu memblokir kontak ini');return}if(!gCan('media'))return;startVN(e)};
  const cm=h('button','cm');cm.type='button';cm.append(ico('camera'));cm.onclick=()=>{if(blockedChat(openChat)){toast('Kamu memblokir kontak ini');return}if(!gCan('media'))return;openCamera(f=>mediaPreview(f))};inp.id='msgin';
  const rpb=h('div','rpb');rpb.id='rpb';rpb.hidden=true;
  cp.classList.add('ci-bot');ms.classList.add('ci-mid');const em=h('button','em');em.type='button';em.append(ico('smile'));em.onclick=()=>{if(window.EIOS){inp.blur();if(!EIOS.picker(inp,cp,{stickers:stickerPane}))inp.focus()}};inp.addEventListener('focus',()=>{if(window.EIOS)EIOS.close()});const cpi=h('div','rzi');cpi.append(inp,cm,em);cp.append(at,cpi,mc,sd,fi);const syncR=()=>{const v=!!inp.value.trim();sd.hidden=!v;mc.hidden=v;cm.hidden=v};inp.addEventListener('rsync',syncR);syncR();const pinb=h('div','pinb');pinb.id='pinb';pinb.hidden=true;const mnl=h('div','mnl');mnl.id='mnl';mnl.hidden=true;
  const topEl=h('div','rzt'),botEl=h('div','rzb');topEl.append(hd,pinb);botEl.append(typ,up,rpb,mnl,cp);ms.classList.add('rzo');
  app.append(ms,topEl,botEl);
  if(chRO){chRO.disconnect();chRO=null}
  if(window.ResizeObserver){let stick=true;ms.addEventListener('scroll',()=>{stick=ms.scrollHeight-ms.scrollTop-ms.clientHeight<140},{passive:true});
    chRO=new ResizeObserver(()=>{app.style.setProperty('--rzt',topEl.offsetHeight+'px');app.style.setProperty('--rzb',botEl.offsetHeight+'px');if(stick)ms.scrollTop=ms.scrollHeight});chRO.observe(topEl);chRO.observe(botEl)}
  fillMsgs(true);paintPin();gPaint();
}
function pv(m){return m.del?'🚫 Pesan dihapus':m.type==='chinv'?'📢 '+(m.adm?'Undangan admin saluran':'Undangan saluran'):m.type==='sticker'?'🏷️ Stiker':m.type==='poll'?'📊 '+String(m.text||'').slice(0,40):m.type==='loc'?'📍 Lokasi':m.type==='contact'?'👤 Kontak: '+String(m.cname||'').slice(0,30):m.type==='file'?'📎 '+String(m.name||'Dokumen').slice(0,40):m.once&&m.type==='image'?'📷 Foto sekali lihat':m.once&&m.type==='video'?'🎥 Video sekali lihat':m.type==='image'?'📷 '+(m.text?String(m.text).slice(0,40):'Foto'):m.type==='video'?'🎥 '+(m.text?String(m.text).slice(0,40):'Video'):m.type==='audio'?'🎤 Pesan suara':m.text}
function safeUrl(u){return typeof u==='string'&&(/^https:\/\/res\.cloudinary\.com\//.test(u)||/^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+\/=]+$/.test(u))}
function zoom(u){
  document.querySelectorAll('.zm').forEach(e=>e.remove());
  const o=h('div','zm'),im=h('img'),cl=ib('close','zx'),dl=ib('down','zx zd'),hint=h('div','zh','Cubit atau ketuk dua kali untuk memperbesar');
  im.src=u;im.draggable=false;im.alt='Foto';o.append(im,cl,dl,hint);document.body.append(o);
  setTimeout(()=>hint.remove(),2600);
  let sc=1,tx=0,ty=0,lastTap=0,d0=0,sc0=1,drag=null;const pts=new Map();
  const clamp=()=>{const mx=Math.max(0,(im.clientWidth*sc-o.clientWidth)/2),my=Math.max(0,(im.clientHeight*sc-o.clientHeight)/2);tx=Math.max(-mx,Math.min(mx,tx));ty=Math.max(-my,Math.min(my,ty))};
  const apply=(smooth)=>{im.style.transition=smooth?'transform .28s cubic-bezier(.22,1,.36,1)':'none';im.style.transform='translate('+tx+'px,'+ty+'px) scale('+sc+')'};
  const zoomAt=(ns,cx,cy)=>{const r=o.getBoundingClientRect(),px=cx-(r.left+r.width/2),py=cy-(r.top+r.height/2),k=ns/sc;tx=px-(px-tx)*k;ty=py-(py-ty)*k;sc=ns;if(sc<=1.001){sc=1;tx=ty=0}clamp()};
  o.style.touchAction='none';
  o.addEventListener('pointerdown',e=>{
    if(e.target.closest('.zx'))return;
    try{o.setPointerCapture(e.pointerId)}catch(x){}
    pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(pts.size===2){const v=[...pts.values()];d0=Math.hypot(v[0].x-v[1].x,v[0].y-v[1].y);sc0=sc;drag=null}
    else drag={x:e.clientX,y:e.clientY,tx,ty,moved:false,t:Date.now()};
  });
  o.addEventListener('pointermove',e=>{
    if(!pts.has(e.pointerId))return;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(pts.size===2){const v=[...pts.values()],d=Math.hypot(v[0].x-v[1].x,v[0].y-v[1].y),cx=(v[0].x+v[1].x)/2,cy=(v[0].y+v[1].y)/2;zoomAt(Math.max(1,Math.min(6,sc0*d/(d0||1))),cx,cy);apply(false)}
    else if(drag){const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dx)+Math.abs(dy)>6)drag.moved=true;if(sc>1){tx=drag.tx+dx;ty=drag.ty+dy;clamp();apply(false)}}
  });
  const end=e=>{
    if(!pts.has(e.pointerId))return;pts.delete(e.pointerId);
    if(pts.size===1){const p=[...pts.values()][0];drag={x:p.x,y:p.y,tx,ty,moved:true,t:0}}
    else if(pts.size===0&&drag){
      if(!drag.moved&&Date.now()-drag.t<350){
        const now=Date.now();
        if(now-lastTap<320){lastTap=0;if(sc>1){sc=1;tx=ty=0}else zoomAt(2.6,e.clientX,e.clientY);apply(true)}
        else{lastTap=now;if(sc===1&&e.target===o)setTimeout(()=>{if(lastTap===now&&sc===1)o.remove()},330)}
      }else if(sc<1.05){sc=1;tx=ty=0;apply(true)}
      drag=null;
    }
  };
  o.addEventListener('pointerup',end);o.addEventListener('pointercancel',end);
  o.addEventListener('wheel',e=>{e.preventDefault();zoomAt(Math.max(1,Math.min(6,sc*(e.deltaY<0?1.2:1/1.2))),e.clientX,e.clientY);apply(true)},{passive:false});
  cl.onclick=()=>o.remove();
  dl.onclick=async()=>{try{if(u.startsWith('data:')){const b=await (await fetch(u)).blob(),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='foto.jpg';document.body.append(a);a.click();a.remove()}else window.open(u,'_blank','noopener')}catch(e){toast('Tidak bisa menyimpan foto')}};
  const key=e=>{if(e.key==='Escape'){o.remove();document.removeEventListener('keydown',key)}};document.addEventListener('keydown',key);
}
function bubble(m,info){
  const mine=m.from===uid,b=h('div','b'+(mine?' me':'')+(m.type&&!['poll','loc','contact','sticker','chinv'].includes(m.type)?' md':'')+(m.type==='sticker'?' stk':'')+(m.once?' once':'')+(Array.isArray(m.mentions)&&m.mentions.includes(uid)?' mtd':''));
  if(info.group&&!mine){const s=h('div','sn',(users[m.from]||{}).name||'Pengguna');applyFx(s,users[m.from]);if(badgeOf(users[m.from])||isStaff(users[m.from]))s.append(vipTag(users[m.from]));{const tt=titleTag(users[m.from]);if(tt)s.append(tt)}s.style.color=(users[m.from]||{}).color||COLORS[0];s.style.cursor='pointer';s.onclick=()=>showProfile(m.from);b.append(s)}
  if(m.del){b.append(h('div','dl','🚫 Pesan ini telah dihapus'),h('small',null,tf(m.ts)));b.dataset.id=m.id||'';return b}
  if(m.fwd)b.append(h('div','fw','↪ Diteruskan'));
  if(m.reply&&typeof m.reply.text==='string'){const q=h('div','qt');q.append(h('div','qn',m.reply.from===uid?'Kamu':((users[m.reply.from]||{}).name||'Pengguna')),h('div','qx',m.reply.text.slice(0,100)));b.append(q)}
  if(m.type==='poll')b.append(pollEl(m));
  else if(m.type==='loc')b.append(locEl(m));
  else if(m.type==='contact')b.append(contactEl(m));
  else if(m.type==='sticker')b.append(stickerEl(m));
  else if(m.type==='chinv')b.append(chinvEl(m));
  else if(m.type==='audio')b.append(safeAudio(m.url)?vnEl(m):document.createTextNode('[media tidak didukung]'));
  else if(m.type==='file')b.append(safeFile(m)?fileEl(m):document.createTextNode('[file tidak didukung]'));
  else if(m.once&&(m.type==='image'||m.type==='video'))b.append(onceEl(m,mine,info));
  else if(m.type){
    if(!safeUrl(m.url))b.append(document.createTextNode('[media tidak didukung]'));
    else if(m.type==='image'){const im=h('img');im.src=m.url;im.alt='Foto';im.onclick=()=>zoom(m.url);im.onload=()=>{const e=$('#ms');if(e&&e.dataset.stick==='1')e.scrollTop=e.scrollHeight};b.append(im)}
    else{const v=h('video');v.src=m.url;v.controls=true;v.preload='metadata';v.playsInline=true;v.onloadedmetadata=()=>{const e=$('#ms');if(e&&e.dataset.stick==='1')e.scrollTop=e.scrollHeight};b.append(v)}
  }else b.append(richText(m));
  if((m.type==='image'||m.type==='video')&&!m.once&&m.text)b.append(h('div','cap',m.text));
  const rc=rxEl(m);if(rc)b.append(rc);
  const sm=h('small',null,(stars[m.id]?'★ ':'')+(m.edited?'diedit · ':'')+tf(m.ts));
  if(mine){const tk=h('span','tk');tk.dataset.ts=m.ts||0;tickPaint(tk,info);sm.append(tk)}
  b.append(sm);b.dataset.id=m.id||'';swipeReply(b,m);longPress(b,()=>selectMsg(m,b));return b;
}
function fillMsgs(first){
  const ms=$('#ms');if(!ms)return;
  const hn=$('#chnm');if(hn&&hn.firstChild){const ni=nameEl(chatInfo(openChat));if(ni.textContent!==hn.firstChild.textContent)hn.replaceChild(ni,hn.firstChild)}
  const sbn=$('#chsub');if(sbn)setSub(sbn,chatInfo(openChat));
  const key=openChat+'\u0001'+chatQ;if(ms.dataset.c!==key){ms.textContent='';ms._m=new Map();ms.dataset.c=key;ms._init=true}
  const near=first||ms.scrollHeight-ms.scrollTop-ms.clientHeight<160;
  ms.dataset.stick=near?'1':'0';
  const info=chatInfo(openChat),list=msgs.filter(m=>m.chat===openChat&&(!chatQ||(!m.del&&(((m.text||'').toLowerCase().includes(chatQ))||((m.name||'').toLowerCase().includes(chatQ)))))),ids=new Set(list.map(m=>m.id));
  ms._m.forEach((v,id)=>{if(!ids.has(id)){if(sel&&sel.el===v.el)exitSel();v.el.remove();ms._m.delete(id)}});
  const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;let di=0;
  list.slice().reverse().forEach(m=>{
    const sig=(m.text||'')+'|'+(m.edited?1:0)+'|'+(m.del?1:0)+'|'+JSON.stringify(m.votes||{})+'|'+(m.url||'').length+'|'+JSON.stringify(m.reactions||{})+'|'+(stars[m.id]?1:0)+'|'+JSON.stringify(m.viewedBy||{})+'|'+(seenOnce[m.id]?1:0)+'|'+badgeOf(users[m.from])+'|'+(m.type==='chinv'?chInvSig(m):''),ex=ms._m.get(m.id);
    if(ex&&ex.sig===sig)return;
    const el=bubble(m,info);
    if(ex){if(sel&&sel.el===ex.el)exitSel();ex.el.replaceWith(el)}
    else{if(!calm){el.classList.add('new');if(ms._init)el.style.setProperty('--d',Math.min(di++,14)*38+'ms');el.addEventListener('animationend',()=>el.classList.remove('new'),{once:true})}ms.append(el)}
    ms._m.set(m.id,{sig,el});
  });
  ms._init=false;
  if(near)ms.scrollTop=ms.scrollHeight;
  reads[openChat]=Date.now();saveReads();
  paintTicks();markRead();
}
function shrink(file,max,q){return new Promise((ok,no)=>{const im=new Image(),u=URL.createObjectURL(file);im.onload=()=>{const k=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',q))};im.onerror=()=>no(new Error('Foto tidak bisa dibaca'));im.src=u})}
function cloud(cfg,kind,file,prog){return new Promise((ok,no)=>{const x=new XMLHttpRequest(),fd=new FormData();fd.append('file',file);fd.append('upload_preset',cfg.uploadPreset);x.open('POST','https://api.cloudinary.com/v1_1/'+cfg.cloudName+'/'+kind+'/upload');x.upload.onprogress=e=>{if(e.lengthComputable)prog(Math.round(e.loaded/e.total*100))};x.onload=()=>{try{const r=JSON.parse(x.responseText);if(x.status<300&&r.secure_url)ok(r.secure_url);else no(new Error((r.error&&r.error.message)||'Upload gagal'))}catch(e){no(new Error('Upload gagal'))}};x.onerror=()=>no(new Error('Jaringan bermasalah'));x.send(fd)})}
async function sendMedia(f,once,cap){
  const chat=openChat,cfg=window.CLOUDINARY||{},ok=!!(cfg.cloudName&&cfg.uploadPreset&&!/ISI_/.test(cfg.cloudName+cfg.uploadPreset));
  const st=$('#up'),say2=t=>{if(!st)return;st.hidden=!t;st.textContent=t||''};
  try{
    let type,url;
    if(f.type.startsWith('image/')){
      type='image';say2('Memproses foto…');
      let d=await shrink(f,1280,.78);if(d.length>850000)d=await shrink(f,900,.6);
      if(ok)url=await cloud(cfg,'image',d,p=>say2('Mengunggah foto '+p+'%'));
      else{if(d.length>850000)throw new Error('Foto terlalu besar');url=d}
    }else if(f.type.startsWith('video/')){
      if(!ok)throw new Error('Video butuh Cloudinary (lihat README)');
      if(f.size>40*1024*1024)throw new Error('Video maksimal 40 MB');
      type='video';url=await cloud(cfg,'video',f,p=>say2('Mengunggah video '+p+'%'));
    }else throw new Error('Hanya foto atau video');
    const d={chat,from:uid,text:once?'':(cap||''),type,url,ts:Date.now()};if(once)d.once=true;
    await db.collection('msgs').add(withReply(d));sendSnd();
    say2('');
  }catch(e){say2(e.message||'Gagal mengunggah');setTimeout(()=>say2(''),4500)}
}
let baseTs=null,notified=new Set(),missed=0;
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
let AC=null;
function ac(){if(!AC){const C=window.AudioContext||window.webkitAudioContext;if(C)AC=new C()}if(AC&&AC.state==='suspended')AC.resume().catch(()=>{});return AC}
['pointerdown','touchstart','keydown'].forEach(ev=>document.addEventListener(ev,ac,{passive:true}));
function tone(f,t0,d,v){if(S&&S.sound===false)return;const c=ac();if(!c)return;const o=c.createOscillator(),g=c.createGain(),t=c.currentTime+t0;o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.02);g.gain.setValueAtTime(v,t+Math.max(.03,d-.05));g.gain.linearRampToValueAtTime(0,t+d);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+d+.02)}
function bell(f,t0,vol){
  if(S&&S.sound===false)return;const c=ac();if(!c)return;
  const t=c.currentTime+t0,g=c.createGain();
  g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(vol,t+.008);g.gain.exponentialRampToValueAtTime(.0008,t+.5);g.connect(c.destination);
  [[1,1],[2.76,.28],[5.4,.1]].forEach(x=>{const o=c.createOscillator(),pg=c.createGain();o.type='sine';o.frequency.value=f*x[0];pg.gain.value=x[1];o.connect(pg);pg.connect(g);o.start(t);o.stop(t+.55)});
}
function whoosh(t0,vol){
  if(S&&S.sound===false)return;const c=ac();if(!c)return;
  const t=c.currentTime+t0,len=Math.floor(c.sampleRate*.3),buf=c.createBuffer(1,len,c.sampleRate),d=buf.getChannelData(0);
  for(let i=0;i<len;i++)d[i]=Math.random()*2-1;
  const n=c.createBufferSource(),bp=c.createBiquadFilter(),g=c.createGain();
  n.buffer=buf;bp.type='bandpass';bp.Q.value=2.2;bp.frequency.setValueAtTime(500,t);bp.frequency.exponentialRampToValueAtTime(3200,t+.2);
  g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(vol,t+.05);g.gain.exponentialRampToValueAtTime(.001,t+.24);
  n.connect(bp);bp.connect(g);g.connect(c.destination);n.start(t);n.stop(t+.3);
  const o=c.createOscillator(),og=c.createGain();
  o.type='sine';o.frequency.setValueAtTime(620,t);o.frequency.exponentialRampToValueAtTime(1480,t+.17);
  og.gain.setValueAtTime(0.0001,t);og.gain.linearRampToValueAtTime(vol*.5,t+.03);og.gain.exponentialRampToValueAtTime(.001,t+.2);
  o.connect(og);og.connect(c.destination);o.start(t);o.stop(t+.22);
}
function sendSnd(){whoosh(0,.5)}
const notifAu=new Audio('sfx/pesan.mp3');notifAu.preload='auto';
document.addEventListener('pointerdown',()=>{notifAu.muted=true;const p=notifAu.play();if(p)p.then(()=>{notifAu.pause();notifAu.currentTime=0;notifAu.muted=false}).catch(()=>{notifAu.muted=false})},{once:true,capture:true});
function beep(){
  const ting=()=>{bell(1318.5,0,.28);bell(1760,.12,.24);bell(1568,.24,.22)};
  try{notifAu.currentTime=0;const p=notifAu.play();if(p)p.catch(ting)}catch(e){ting()}
}
function showSys(t,b,tag){
  const o={body:b,tag,icon:'icons/icon-192.png',badge:'icons/icon-192.png',renotify:true,vibrate:[300,150,300],requireInteraction:tag==='call'};
  const sw=navigator.serviceWorker?Promise.race([navigator.serviceWorker.ready,new Promise((_,j)=>setTimeout(j,2500))]):Promise.reject();
  sw.then(r=>r.showNotification(t,o)).catch(()=>{try{new Notification(t,o)}catch(e){}});
}
function pop(t,b,tag){
  if(document.visibilityState==='visible'){beep();return}
  beep();missed++;document.title='('+missed+') RafChat';
  if(navigator.vibrate)navigator.vibrate(120);
  if(!('Notification' in window)||Notification.permission!=='granted')return;
  showSys(t,b,tag);
}
function checkNew(){
  if(baseTs===null){baseTs=msgs.reduce((a,m)=>Math.max(a,m.ts||0),0);return}
  msgs.filter(m=>m.ts>baseTs&&m.from!==uid&&mine(m.chat)).forEach(m=>{
    const k=m.ts+'|'+m.from;if(notified.has(k))return;notified.add(k);
    if(openChat===m.chat&&document.visibilityState==='visible'){beep();return}
    const info=chatInfo(m.chat),who=(users[m.from]||{}).name||'Pengguna';
    pop(info.group?info.name:who,(info.group?who+': ':'')+(Array.isArray(m.mentions)&&m.mentions.includes(uid)?'📣 Kamu disebut: ':'')+pv(m),m.chat);
  });
}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){missed=0;document.title='RafChat'}});
function notifBanner(b){
  const r=h('div','nb');
  if('Notification' in window&&Notification.permission==='default'){
    r.append(h('span',null,'Aktifkan notifikasi pesan baru'));
    const x=h('button',null,'Aktifkan');x.onclick=()=>Notification.requestPermission().then(()=>fillBody());r.append(x);b.append(r);
  }else if(!('Notification' in window)&&/iPhone|iPad/.test(navigator.userAgent)&&!matchMedia('(display-mode: standalone)').matches){
    r.append(h('span',null,'Di iPhone: buka lewat Safari, lalu Bagikan > Tambah ke Layar Utama agar notifikasi aktif.'));b.append(r);
  }
}
/* ===== Foto dan video sekali lihat ===== */
let seenOnce={};try{seenOnce=JSON.parse(localStorage.getItem('rc_once')||'{}')}catch(e){}
function onceViewed(m){return !!((m.viewedBy&&m.viewedBy[uid])||seenOnce[m.id])}
function onceCount(m){return m.viewedBy&&typeof m.viewedBy==='object'?Object.keys(m.viewedBy).filter(k=>k!==m.from).length:0}
function isDm(c){return c!=='general'&&!String(c).startsWith('g:')}
function onceEl(m,mine,info){
  const vid=m.type==='video',seen=onceViewed(m),c=h('button','oncard'+(mine||seen?' off':'')),ic=h('span','oic'),t=h('span','otx');
  let sub;
  if(mine){const n=onceCount(m);sub=n?(info.group?'Dibuka · '+n+' orang':'Dibuka'):'Belum dibuka'}
  else sub=seen?'Sudah dibuka':'Ketuk untuk melihat';
  ic.append(ico('once'));t.append(h('span','onm',(vid?'Video':'Foto')+' · Sekali lihat'),h('span','osb',sub));
  c.append(ic,t);
  if(!mine&&!seen)c.onclick=()=>openOnce(m);
  return c;
}
function openOnce(m){
  if(document.querySelector('.onv'))return;
  if(onceViewed(m)){toast('Media ini sudah dibuka');return}
  if(!safeUrl(m.url)){toast('Media tidak tersedia');return}
  const url=m.url,vid=m.type==='video',o=h('div','onv'),cl=ib('close','onx'),tag=h('div','ont','Sekali lihat'),st=h('div','ons','Memuat…'),el=h(vid?'video':'img');
  let done=false;
  const mark=()=>{
    if(done)return;done=true;st.remove();
    seenOnce[m.id]=Date.now();try{localStorage.setItem('rc_once',JSON.stringify(seenOnce))}catch(e){}
    const u={['viewedBy.'+uid]:Date.now()};
    if(isDm(m.chat))u.url=firebase.firestore.FieldValue.delete();
    db.collection('msgs').doc(m.id).update(u).catch(e=>toast('Status dibuka belum tersimpan ('+(e.code||'error')+')'));
    if(openChat)fillMsgs();
  };
  const close=()=>{if(vid){try{el.pause()}catch(e){}el.removeAttribute('src');el.load()}else el.removeAttribute('src');o.remove()};
  el.onerror=()=>{if(done)return;o.remove();toast('Gagal memuat media, coba lagi')};
  el.oncontextmenu=e=>e.preventDefault();
  if(vid){el.controls=true;el.autoplay=true;el.playsInline=true;el.disablePictureInPicture=true;el.setAttribute('controlslist','nodownload noplaybackrate');el.onloadeddata=mark}
  else{el.alt='Foto';el.draggable=false;el.onload=mark}
  cl.onclick=close;o.append(cl,tag,el,st);document.body.append(o);
  el.src=url;
}
/* ===== Pratinjau dan keterangan (caption) foto atau video ===== */
function busy(t){let e=document.getElementById('busy');if(!t){if(e)e.remove();return}if(!e){e=h('div','busy');e.id='busy';document.body.append(e)}e.textContent=t}
function pickFile(accept,cb){
  const fi=h('input');fi.type='file';fi.accept=accept;fi.hidden=true;document.body.append(fi);
  fi.onchange=()=>{const f=fi.files[0];fi.remove();if(f)cb(f)};fi.click();
}
function captionSheet(f,o){
  let cur=f;
  const url0=URL.createObjectURL(f),vid=f.type.startsWith('video/'),w=h('div','mp'),box=h('div','mpb'),el=h(vid?'video':'img'),pw=h('div','mpv');
  let url=url0;
  el.src=url;if(vid){el.controls=true;el.playsInline=true;el.muted=true}else el.alt='Pratinjau';
  pw.append(el);
  if(!vid){const eb=h('button','mped');eb.append(ico('edit'),h('span',null,'Edit'));eb.onclick=()=>photoEditor(cur,nf=>{cur=nf;const u=URL.createObjectURL(nf);try{URL.revokeObjectURL(url)}catch(e){}url=u;el.src=u});pw.append(eb)}
  const cap=h('input','fld'),row=h('div','mpr'),cn=h('button','rb','Batal'),ok=h('button','btn',o.btn||'Kirim');
  cap.placeholder='Tambahkan keterangan…';cap.maxLength=200;
  const close=()=>{try{URL.revokeObjectURL(url)}catch(e){}w.remove()};
  cn.onclick=close;ok.onclick=()=>{const c=cap.value.trim();close();o.onSend(c,cur)};
  cap.onkeydown=e=>{if(e.key==='Enter')ok.click()};
  row.append(cn,ok);box.append(pw,cap,row);w.append(h('div','mpt',o.title||'Pratinjau'),box);document.body.append(w);
  setTimeout(()=>{try{cap.focus()}catch(e){}},60);
}
/* ===== Editor foto: gambar, teks, filter, putar, pangkas ===== */
const PE_COL=['#ffffff','#111111','#ff453a','#ff9f0a','#ffd60a','#30d158','#0a84ff','#bf5af2'];
const PE_FIL={none:['Asli',null],bright:['Cerah',(r,g,b)=>{r=(r-128)*1.1+128+16;g=(g-128)*1.1+128+16;b=(b-128)*1.1+128+16;const l=(r+g+b)/3;return[l+(r-l)*1.25,l+(g-l)*1.25,l+(b-l)*1.25]}],warm:['Hangat',(r,g,b)=>[r*1.08+10,g*1.02,b*.88]],cool:['Dingin',(r,g,b)=>[r*.9,g*1.01,b*1.1+10]],mono:['Hitam putih',(r,g,b)=>{const l=.3*r+.59*g+.11*b;return[l,l,l]}],sepia:['Sepia',(r,g,b)=>[.393*r+.769*g+.189*b,.349*r+.686*g+.168*b,.272*r+.534*g+.131*b]],fade:['Pudar',(r,g,b)=>[(r-128)*.82+150,(g-128)*.82+150,(b-128)*.82+150]],drama:['Dramatis',(r,g,b)=>{r=(r-128)*1.3+128;g=(g-128)*1.3+128;b=(b-128)*1.3+128;const l=(r+g+b)/3;return[l+(r-l)*1.1,l+(g-l)*1.1,l+(b-l)*1.1]}]};
function photoEditor(file,done){
  const img=new Image(),u=URL.createObjectURL(file);
  img.onload=()=>{URL.revokeObjectURL(u);let k=Math.min(1,1600/Math.max(img.naturalWidth,img.naturalHeight));const c=document.createElement('canvas');c.width=Math.max(1,Math.round(img.naturalWidth*k));c.height=Math.max(1,Math.round(img.naturalHeight*k));c.getContext('2d').drawImage(img,0,0,c.width,c.height);run(c)};
  img.onerror=()=>{URL.revokeObjectURL(u);toast('Foto tidak bisa dibuka untuk diedit')};img.src=u;
  function run(orig0){
    let st={orig:orig0,fil:'none',strokes:[],texts:[]},hist=[],fcache=null,fkey='',tool='draw',col=PE_COL[2],size=8,cur=null,dragT=null;
    const copy=x=>({orig:x.orig,fil:x.fil,strokes:x.strokes.map(a=>({c:a.c,s:a.s,p:a.p.slice()})),texts:x.texts.map(a=>({...a}))});
    const push=()=>{hist.push(copy(st));if(hist.length>15)hist.shift();upUndo()};
    const w=h('div','ped'),top=h('div','pet'),stage=h('div','pes'),cv=h('canvas'),opt=h('div','peo'),tabs=h('div','pet2');
    const bx=h('button','pib'),bu=h('button','pib','Urungkan'),bd=h('button','pib ok','Selesai');bx.append(ico('close'));
    const upUndo=()=>{bu.disabled=!hist.length};upUndo();
    top.append(bx,bu,bd);stage.append(cv);w.append(top,stage,opt,tabs);document.body.append(w);
    const ctx=cv.getContext('2d');
    function filtered(){
      const key=st.fil+'|'+st.orig.width+'x'+st.orig.height+'|'+(st.orig._id||(st.orig._id=Math.random()));
      if(fcache&&fkey===key)return fcache;
      const fn=PE_FIL[st.fil][1],o=st.orig;
      if(!fn){fcache=o;fkey=key;return o}
      const c=document.createElement('canvas');c.width=o.width;c.height=o.height;const x=c.getContext('2d');x.drawImage(o,0,0);
      const d=x.getImageData(0,0,c.width,c.height),a=d.data;
      for(let i=0;i<a.length;i+=4){const v=fn(a[i],a[i+1],a[i+2]);a[i]=v[0]<0?0:v[0]>255?255:v[0];a[i+1]=v[1]<0?0:v[1]>255?255:v[1];a[i+2]=v[2]<0?0:v[2]>255?255:v[2]}
      x.putImageData(d,0,0);fcache=c;fkey=key;return c;
    }
    function draw(x){
      const o=st.orig;x.clearRect(0,0,o.width,o.height);x.drawImage(filtered(),0,0);
      x.lineCap='round';x.lineJoin='round';
      st.strokes.concat(cur?[cur]:[]).forEach(a=>{x.strokeStyle=a.c;x.fillStyle=a.c;x.lineWidth=a.s;x.beginPath();if(a.p.length<4){x.arc(a.p[0],a.p[1],a.s/2,0,7);x.fill()}else{x.moveTo(a.p[0],a.p[1]);for(let i=2;i<a.p.length;i+=2)x.lineTo(a.p[i],a.p[i+1]);x.stroke()}});
      st.texts.forEach(t=>{x.font='700 '+t.s+'px -apple-system,system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineWidth=Math.max(2,t.s/9);x.strokeStyle=t.c==='#111111'?'rgba(255,255,255,.85)':'rgba(0,0,0,.45)';x.strokeText(t.t,t.x,t.y);x.fillStyle=t.c;x.fillText(t.t,t.x,t.y)});
    }
    function paint(){const o=st.orig;if(cv.width!==o.width||cv.height!==o.height){cv.width=o.width;cv.height=o.height}draw(ctx)}
    const pos=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*cv.width/r.width,(e.clientY-r.top)*cv.height/r.height]};
    const sc=()=>cv.width/cv.getBoundingClientRect().width;
    cv.style.touchAction='none';
    cv.addEventListener('pointerdown',e=>{
      const[x,y]=pos(e);
      if(tool==='draw'){cv.setPointerCapture(e.pointerId);cur={c:col,s:size*sc(),p:[x,y]};paint()}
      else if(tool==='text'){let b=null,bd=1e9;st.texts.forEach(t=>{const d=Math.hypot(t.x-x,t.y-y);if(d<bd&&d<Math.max(t.s*2,60*sc())){bd=d;b=t}});if(b){cv.setPointerCapture(e.pointerId);push();dragT={t:b,dx:b.x-x,dy:b.y-y}}}
    });
    cv.addEventListener('pointermove',e=>{const[x,y]=pos(e);if(cur){cur.p.push(x,y);paint()}else if(dragT){dragT.t.x=x+dragT.dx;dragT.t.y=y+dragT.dy;paint()}});
    const up=()=>{if(cur){push2();cur=null;paint()}dragT=null};
    function push2(){const a=cur;cur=null;hist.push(copy(st));if(hist.length>15)hist.shift();st.strokes.push(a);upUndo()}
    cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
    const mk=(src,fn)=>{const c=document.createElement('canvas');[c.width,c.height]=fn(src);return c};
    function xform(kind,arg){
      push();const o=st.orig,W=o.width,H=o.height;let n,m;
      if(kind==='rl'||kind==='rr'){n=mk(o,s=>[s.height,s.width]);const x=n.getContext('2d');if(kind==='rr'){x.translate(H,0);x.rotate(Math.PI/2);m=(px,py)=>[H-py,px]}else{x.translate(0,W);x.rotate(-Math.PI/2);m=(px,py)=>[py,W-px]}x.drawImage(o,0,0)}
      else if(kind==='fl'){n=mk(o,s=>[s.width,s.height]);const x=n.getContext('2d');x.translate(W,0);x.scale(-1,1);x.drawImage(o,0,0);m=(px,py)=>[W-px,py]}
      else{const[ar]=[arg];let cw=W,ch=W/ar;if(ch>H){ch=H;cw=H*ar}cw=Math.round(cw);ch=Math.round(ch);const cx=Math.round((W-cw)/2),cy=Math.round((H-ch)/2);n=mk(o,()=>[cw,ch]);n.getContext('2d').drawImage(o,cx,cy,cw,ch,0,0,cw,ch);m=(px,py)=>[px-cx,py-cy]}
      st.orig=n;
      st.strokes.forEach(a=>{for(let i=0;i<a.p.length;i+=2){const q=m(a.p[i],a.p[i+1]);a.p[i]=q[0];a.p[i+1]=q[1]}});
      st.texts.forEach(t=>{const q=m(t.x,t.y);t.x=q[0];t.y=q[1]});
      paint();
    }
    const chip=(label,on,fn,extra)=>{const b=h('button','pch'+(on?' on':''),label);if(extra)b.style.cssText=extra;b.onclick=fn;return b};
    const colors=()=>{const r=h('div','pcl');PE_COL.forEach(c=>{const b=h('button','pcd'+(c===col?' on':''));b.style.background=c;b.onclick=()=>{col=c;panel()};r.append(b)});return r};
    function panel(){
      opt.textContent='';opt.classList.remove('in');void opt.offsetWidth;opt.classList.add('in');
      if(tool==='draw'){
        const r=h('div','pcr'),sl=h('input');sl.type='range';sl.min=3;sl.max=28;sl.value=size;sl.oninput=()=>{size=+sl.value};
        r.append(h('span','pl','Tebal'),sl);opt.append(colors(),r);
      }else if(tool==='text'){
        const r=h('div','pcr'),inp=h('input','fld'),add=h('button','pch on','Tambah');inp.placeholder='Ketik teks…';inp.maxLength=60;
        const sl=h('input');sl.type='range';sl.min=24;sl.max=140;sl.value=64;
        const go=()=>{const t=inp.value.trim();if(!t)return;push();st.texts.push({t,x:cv.width/2,y:cv.height/2,s:Math.round(+sl.value*cv.width/900),c:col});inp.value='';paint();toast('Geser teks di foto untuk memindah')};
        add.onclick=go;inp.onkeydown=e=>{if(e.key==='Enter')go()};r.append(inp,add);
        const r2=h('div','pcr');r2.append(h('span','pl','Ukuran'),sl);opt.append(colors(),r,r2);
      }else if(tool==='filter'){
        const r=h('div','pcs');Object.keys(PE_FIL).forEach((k,i)=>{const b=chip(PE_FIL[k][0],st.fil===k,()=>{if(st.fil===k)return;push();st.fil=k;paint();panel()});b.style.setProperty('--n',i);r.append(b)});opt.append(r);
      }else if(tool==='rotate'){
        const r=h('div','pcs');[['⟲ Kiri',()=>xform('rl')],['⟳ Kanan',()=>xform('rr')],['⇋ Balik',()=>xform('fl')]].forEach(([l,f],i)=>{const b=chip(l,false,f);b.style.setProperty('--n',i);r.append(b)});opt.append(r);
      }else{
        const r=h('div','pcs');[['1:1',1],['4:3',4/3],['3:4',3/4],['16:9',16/9],['9:16',9/16]].forEach(([l,a],i)=>{const b=chip(l,false,()=>xform('crop',a));b.style.setProperty('--n',i);r.append(b)});opt.append(r);
      }
    }
    [['draw','Gambar'],['text','Teks'],['filter','Filter'],['rotate','Putar'],['crop','Pangkas']].forEach(([k,l])=>{const b=h('button','ptb'+(k===tool?' on':''),l);b.onclick=()=>{tool=k;tabs.querySelectorAll('.ptb').forEach(x=>x.classList.toggle('on',x===b));panel()};tabs.append(b)});
    const closeEd=()=>{w.classList.add('out');setTimeout(()=>w.remove(),220)};
    bx.onclick=closeEd;
    bu.onclick=()=>{if(!hist.length)return;st=hist.pop();fcache=null;fkey='';paint();upUndo()};
    bd.onclick=()=>{
      cur=null;const o=st.orig,out=document.createElement('canvas');out.width=o.width;out.height=o.height;draw(out.getContext('2d'));
      out.toBlob(b=>{if(!b){toast('Gagal menyimpan foto');return}const nm=(file.name||'foto').replace(/\.[^.]+$/,'')+'-edit.jpg';done(new File([b],nm,{type:'image/jpeg'}));closeEd()},'image/jpeg',.92);
    };
    paint();panel();
  }
}
function mediaPreview(f){
  if(!f.type.startsWith('image/')&&!f.type.startsWith('video/')){sendMedia(f);return}
  captionSheet(f,{title:f.type.startsWith('video/')?'Kirim video':'Kirim foto',btn:'Kirim',onSend:(cap,nf)=>sendMedia(nf||f,false,cap)});
}
/* ===== Kirim dokumen ===== */
function fmtSize(n){return n>=1048576?(n/1048576).toFixed(1)+' MB':Math.max(1,Math.round(n/1024))+' KB'}
function upStatus(t){const e=$('#up');if(!e)return;e.hidden=!t;e.textContent=t||''}
function safeFile(m){const u=m.url;return typeof u==='string'&&(/^https:\/\/res\.cloudinary\.com\//.test(u)||(u.length<900000&&/^data:[\w.+-]+\/[\w.+-]+(;[\w=.+-]+)*;base64,[A-Za-z0-9+\/=]+$/.test(u)))}
function fileEl(m){
  const c=h('button','fcard'),ic=h('span','fic'),t=h('span','ftx');
  ic.append(ico('file'));t.append(h('span','fnm',String(m.name||'Dokumen').slice(0,80)),h('span','fsz',fmtSize(m.size||0)));
  c.append(ic,t);c.onclick=()=>openFile(m);return c;
}
async function openFile(m){
  const name=String(m.name||'dokumen').replace(/[\\\/:*?"<>|]/g,'_').slice(0,80);
  if(m.url.startsWith('data:')){
    try{const b=await (await fetch(m.url)).blob(),u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),8000)}catch(e){toast('Tidak bisa membuka file')}
  }else window.open(m.url,'_blank','noopener');
}
function attachMenu(fi,anchor){
  document.querySelectorAll('input.tmpf').forEach(e=>e.remove());
  if(document.querySelector('.ctxbg'))return;
  const bg=h('div','ctxbg'),box=h('div','ctx rowctx attm'),menu=h('div','cmenu'),df=h('input'),of=h('input'),ok=armer();
  df.type='file';df.hidden=true;df.className='tmpf';document.body.append(df);
  of.type='file';of.accept='image/*,video/*';of.hidden=true;of.className='tmpf';document.body.append(of);
  df.onchange=()=>{const f=df.files[0];df.remove();if(f)sendFile(f)};
  of.onchange=()=>{const f=of.files[0];of.remove();if(f)sendMedia(f,true)};
  const close=()=>{bg.remove();box.remove()};
  let n=0;
  const item=(i,t,f)=>{const b=h('button');b.style.setProperty('--n',n++);b.append(ico(i),h('span',null,t));b.onclick=()=>{if(!ok())return;close();f()};return b};
  const gw=(k,f)=>()=>{if(gCan(k))f()};
  menu.append(item('camera','Kamera',gw('media',()=>openCamera(f=>mediaPreview(f)))),item('image','Foto atau video',gw('media',()=>fi.click())),item('once','Foto atau video sekali lihat',gw('media',()=>of.click())),item('file','Dokumen',gw('media',()=>df.click())),item('poll','Polling',gw('text',pollCreate)),item('loc','Lokasi',gw('text',sendLoc)),item('contact','Kontak',gw('text',contactPick)));
  bg.onclick=()=>{if(!ok())return;close();df.remove();of.remove()};
  bg.style.cssText='position:fixed;top:0;left:0;right:0;bottom:0;z-index:45';
  box.style.cssText='position:fixed;z-index:46;display:flex;flex-direction:column;gap:8px;width:'+Math.min(300,innerWidth-24)+'px';
  box.append(menu);document.body.append(bg,box);
  const H=box.offsetHeight,r=anchor?anchor.getBoundingClientRect():{top:innerHeight-70,left:12};
  let y=r.top-H-10;if(y<12)y=12;
  box.style.top=y+'px';box.style.left=Math.max(12,Math.min(r.left,innerWidth-box.offsetWidth-12))+'px';box.style.transformOrigin='bottom left';
}
async function sendFile(f){
  const chat=openChat,cfg=window.CLOUDINARY||{},ok=!!(cfg.cloudName&&cfg.uploadPreset&&!/ISI_/.test(cfg.cloudName+cfg.uploadPreset));
  try{
    if(f.size>10*1048576)throw new Error('Dokumen maksimal 10 MB');
    let url;
    if(ok)url=await cloud(cfg,'auto',f,p=>upStatus('Mengunggah dokumen '+p+'%'));
    else{
      if(f.size>550*1024)throw new Error('Tanpa Cloudinary, dokumen maksimal 550 KB');
      upStatus('Memproses dokumen…');
      url=await new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=()=>rej(r.error);r.readAsDataURL(f)});
      if(!/^data:[\w.+-]+\/[\w.+-]+/.test(url))url=url.replace(/^data:[^;,]*/,'data:application/octet-stream');
    }
    await db.collection('msgs').add(withReply({chat,from:uid,text:'',type:'file',url,name:f.name.slice(0,80),size:f.size,ts:Date.now()}));sendSnd();
    upStatus('');
  }catch(e){upStatus(e.message||'Gagal mengirim dokumen');setTimeout(()=>upStatus(''),4500)}
}
/* ===== Telepon suara dan video (WebRTC + sinyal lewat Firestore) ===== */
let cur=null,incoming=null,ringT=null;
function ice(){return{iceServers:[{urls:'stun:stun.l.google.com:19302'}].concat(window.ICE_EXTRA||[])}}
function fmt(n){return String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0')}
function toast(t){const e=h('div','toast',t);document.body.append(e);setTimeout(()=>e.remove(),3500)}
function ringStart(){ringStop();const play=()=>{[[988,0],[784,.2],[988,.4],[784,.6],[988,.8]].forEach(x=>tone(x[0],x[1],.16,.6));if(navigator.vibrate)navigator.vibrate([300,150,300])};play();ringT=setInterval(play,2800)}
function ringbackStart(){ringStop();const play=()=>tone(425,0,1,.35);play();ringT=setInterval(play,3000)}
function ringStop(){clearInterval(ringT);ringT=null}
function cbtn(icon,cls,label,fn){const b=h('button','cbt '+cls);b.append(ico(icon),h('span',null,label));b.onclick=fn;return b}
function mediaErr(e,video){
  const n=(e&&e.name)||'';
  if(!window.isSecureContext||!navigator.mediaDevices)return 'Mikrofon/kamera tidak tersedia di WebView ini (butuh HTTPS dan izin dari aplikasi)';
  if(n==='NotAllowedError'||n==='SecurityError')return 'Izin '+(video?'kamera & mikrofon':'mikrofon')+' ditolak oleh aplikasi/sistem. Aktifkan di Pengaturan HP > Aplikasi > izin';
  if(n==='NotFoundError')return 'Mikrofon'+(video?'/kamera':'')+' tidak ditemukan';
  if(n==='NotReadableError')return 'Mikrofon'+(video?'/kamera':'')+' sedang dipakai aplikasi lain';
  return 'Gagal mengakses mikrofon'+(video?'/kamera':'')+': '+(n||'error');
}
async function gum(c){
  // Coba lagi sekali bila WebView gagal membuka perangkat (NotReadableError / AbortError)
  try{return await navigator.mediaDevices.getUserMedia(c)}
  catch(e){
    if(e&&(e.name==='NotReadableError'||e.name==='AbortError')){
      await new Promise(r=>setTimeout(r,500));
      return await navigator.mediaDevices.getUserMedia(c);
    }
    throw e;
  }
}
function mediaDetail(e){return e?((e.name||'error')+(e.message?': '+String(e.message).slice(0,80):'')):''}
async function getMic(){
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){toast(mediaErr(null,false));return null}
  try{return await gum({audio:true})}catch(e){console.error('getMic',e);toast(mediaErr(e,false)+' ['+mediaDetail(e)+']');return null}
}
async function getMedia(video){
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){toast(mediaErr(null,video));return null}
  try{return await gum({audio:true,video:video?{facingMode:'user',width:{ideal:640},height:{ideal:480}}:false})}
  catch(e){console.error('getMedia',e);toast(mediaErr(e,video)+' ['+mediaDetail(e)+']');return null}
}
function callUI(peer,status,mode,video){
  let o=$('#call');if(!o){o=h('div','call');o.id='call';document.body.append(o)}
  o.textContent='';o.className='call'+(video?' vid':'');
  if(video&&mode!=='in'){
    const rv=h('video','rv'),lv=h('video','lv');
    rv.id='rv';rv.autoplay=true;rv.playsInline=true;lv.id='lv';lv.autoplay=true;lv.muted=true;lv.playsInline=true;
    if(cur)lv.srcObject=cur.stream;o.append(rv,lv);
  }
  const av=avatar(peer),st=h('div','cs',status),top=h('div','ctop'),row=h('div','cb');
  av.classList.add('big');st.id='cst';top.append(av,h('div','cn',peer.name||'Pengguna'),st);
  if(mode==='in')row.append(cbtn('phone','end','Tolak',declineCall),cbtn(video?'video':'phone','ok','Terima',acceptCall));
  else{
    const m=cbtn('mic','','Bisukan',()=>{const t=cur&&cur.stream.getAudioTracks()[0];if(t){t.enabled=!t.enabled;m.classList.toggle('off',!t.enabled)}});
    row.append(m);
    if(video){
      const cm=cbtn('video','','Kamera',()=>{const t=cur&&cur.stream.getVideoTracks()[0];if(t){t.enabled=!t.enabled;cm.classList.toggle('off',!t.enabled)}});
      row.append(cm,cbtn('flip','','Putar',flipCam));
    }
    row.append(cbtn('phone','end','Akhiri',()=>endCall('ended')));
  }
  o.append(top,row);
}
function setStatus(t){const e=$('#cst');if(e)e.textContent=t}
function wirePc(k){
  const pc=k.pc;
  pc.ontrack=e=>{
    if(k.video){const rv=$('#rv');if(rv){rv.srcObject=e.streams[0];const p=rv.play();if(p&&p.catch)p.catch(()=>{})}return}
    let a=$('#ra');if(!a){a=document.createElement('audio');a.id='ra';a.autoplay=true;a.playsInline=true;document.body.append(a)}a.srcObject=e.streams[0];
  };
  pc.onconnectionstatechange=()=>{
    if(pc.connectionState==='connected'&&!k.t0){k.t0=Date.now();const o=$('#call');if(o)o.classList.add('live');k.timer=setInterval(()=>setStatus('Terhubung · '+fmt(Math.round((Date.now()-k.t0)/1000))),1000);setStatus('Terhubung · 00:00')}
    if(pc.connectionState==='failed'||pc.connectionState==='closed')endCall('ended');
  };
}
function pushCand(k,field,c){k.chain=k.chain.then(()=>k.ref.update({[field]:firebase.firestore.FieldValue.arrayUnion(c.toJSON())})).catch(()=>{})}
async function flipCam(){
  const k=cur;if(!k||!k.video)return;
  const old=k.stream.getVideoTracks()[0];if(!old)return;
  const face=k.facing==='environment'?'user':'environment';
  try{
    const ns=await navigator.mediaDevices.getUserMedia({video:{facingMode:face}}),nt=ns.getVideoTracks()[0];
    const snd=k.pc.getSenders().find(x=>x.track&&x.track.kind==='video');
    if(snd)await snd.replaceTrack(nt);
    k.stream.removeTrack(old);old.stop();k.stream.addTrack(nt);k.facing=face;
    const lv=$('#lv');if(lv){lv.srcObject=k.stream;lv.style.transform=face==='user'?'scaleX(-1)':'none'}
  }catch(e){toast('Tidak bisa memutar kamera')}
}
async function startCall(o,video){
  if(blocked.includes(o)){toast('Kamu memblokir kontak ini');return}
  if(cur||incoming)return;
  if(!window.RTCPeerConnection||!navigator.mediaDevices){toast('Browser ini belum mendukung panggilan');return}
  const stream=await getMedia(video);if(!stream)return;
  const peer=users[o]||{name:'Pengguna'},pc=new RTCPeerConnection(ice()),ref=db.collection('calls').doc();
  let go;const k=cur={pc,ref,stream,peer,role:'out',o,n:0,chain:new Promise(r=>{go=r}),t0:0,video:!!video,facing:'user'};
  callUI(peer,video?'Memanggil (video)…':'Memanggil…','out',!!video);ringbackStart();
  stream.getTracks().forEach(t=>pc.addTrack(t,stream));wirePc(k);
  pc.onicecandidate=e=>{if(e.candidate)pushCand(k,'callerCand',e.candidate)};
  try{
    await pc.setLocalDescription(await pc.createOffer());
    await ref.set({from:uid,to:o,video:!!video,state:'ringing',offer:{type:pc.localDescription.type,sdp:pc.localDescription.sdp},callerCand:[],calleeCand:[],ts:Date.now()});
    go();
  }catch(e){toast('Panggilan gagal: '+(e.code||e.message));finishCall('ended');return}
  k.unsub=ref.onSnapshot(onCallDoc,()=>{});
  k.timeout=setTimeout(()=>{if(cur===k&&!k.rd)endCall('missed')},45000);
}
function onCallDoc(snap){
  const k=cur;if(!k||!snap.exists)return;const d=snap.data();
  if(k.role==='out'&&d.answer&&!k.rd){k.rd=k.pc.setRemoteDescription(d.answer);k.rd.catch(()=>{});setStatus('Menyambungkan…');ringStop();tone(1046,0,.12,.15)}
  const list=(k.role==='out'?d.calleeCand:d.callerCand)||[];
  if(k.rd&&list.length>k.n){const add=list.slice(k.n);k.n=list.length;k.rd.then(()=>add.forEach(c=>k.pc.addIceCandidate(c).catch(()=>{}))).catch(()=>{})}
  if(d.state==='declined'||d.state==='ended'||d.state==='missed')finishCall(d.state);
}
function endCall(state){const k=cur;if(!k)return;k.ref.update({state}).catch(()=>{});finishCall(state)}
function finishCall(state){
  const k=cur;if(!k)return;cur=null;
  clearTimeout(k.timeout);clearInterval(k.timer);if(k.unsub)k.unsub();
  try{k.stream.getTracks().forEach(t=>t.stop());k.pc.close()}catch(e){}
  const a=$('#ra');if(a)a.remove();const o=$('#call');if(o)o.remove();ringStop();tone(480,0,.18,.14);tone(380,.2,.25,.14);
  if(k.role==='out'){
    const sec=k.t0?Math.round((Date.now()-k.t0)/1000):0,kind=k.video?'📹 Panggilan video':'📞 Panggilan suara';
    db.collection('msgs').add({chat:dmId(k.o),from:uid,text:sec?kind+' · '+fmt(sec):kind+' tidak terjawab',ts:Date.now()}).catch(()=>{});
  }
}
function listenCalls(){
  db.collection('calls').where('to','==',uid).where('state','==','ringing').onSnapshot(sn=>{
    sn.docChanges().forEach(ch=>{
      const d=ch.doc.data();
      if(ch.type==='added'){
        if(Date.now()-d.ts>120000)return;
        if(blocked.includes(d.from)){ch.doc.ref.update({state:'declined'}).catch(()=>{});return}
        if(cur||incoming){ch.doc.ref.update({state:'declined'}).catch(()=>{});return}
        incoming={id:ch.doc.id,ref:ch.doc.ref,d};
        const peer=users[d.from]||{name:'Pengguna'},txt=d.video?'Panggilan video masuk':'Panggilan suara masuk';
        callUI(peer,txt,'in',!!d.video);ringStart();pop(peer.name||'Pengguna',txt,'call');
      }else if(ch.type==='removed'&&incoming&&incoming.id===ch.doc.id)dismissIncoming();
    });
  },e=>toast('Telepon masuk tidak aktif: '+(e.code||e.message)));
}
function dismissIncoming(){incoming=null;ringStop();const o=$('#call');if(o)o.remove()}
function declineCall(){const inc=incoming;if(!inc)return;inc.ref.update({state:'declined'}).catch(()=>{});dismissIncoming()}
async function acceptCall(){
  const inc=incoming;if(!inc)return;ringStop();
  const video=!!inc.d.video;
  let stream=await getMedia(video);
  if(!stream&&video){toast('Kamera gagal, lanjut tanpa video');stream=await getMedia(false)}
  if(!stream){toast('Mikrofon gagal, kamu bisa mendengar tapi lawan bicara tidak mendengarmu');stream=new MediaStream()}
  incoming=null;
  const peer=users[inc.d.from]||{name:'Pengguna'},pc=new RTCPeerConnection(ice());
  const k=cur={pc,ref:inc.ref,stream,peer,role:'in',n:0,chain:Promise.resolve(),t0:0,video,facing:'user'};
  callUI(peer,'Menyambungkan…','live',video);
  stream.getTracks().forEach(t=>pc.addTrack(t,stream));wirePc(k);
  pc.onicecandidate=e=>{if(e.candidate)pushCand(k,'calleeCand',e.candidate)};
  try{
    k.rd=pc.setRemoteDescription(inc.d.offer);await k.rd;
    await pc.setLocalDescription(await pc.createAnswer());
    await inc.ref.update({answer:{type:pc.localDescription.type,sdp:pc.localDescription.sdp},state:'active'});
  }catch(e){toast('Panggilan gagal: '+(e.code||e.message));finishCall('ended');return}
  k.unsub=inc.ref.onSnapshot(onCallDoc,()=>{});
}
/* ===== Menu +, grup ===== */
let myG={},gErr='';
let annCfg={};
function canAnn(){return isOwnerMe()||isStaff(me)}
function annPaint(){
  let bn=document.getElementById('ann');
  const text=String(annCfg.text||'').trim();let seen=0;try{seen=+localStorage.getItem('rc_ann')||0}catch(e){}
  if(openChat!=='general'||!text||seen===annCfg.ts){if(bn)bn.remove();return}
  const hd=document.querySelector('.ch');if(!hd)return;
  if(!bn){
    bn=h('div');bn.id='ann';
    bn.style.cssText='display:flex;gap:10px;align-items:flex-start;margin:8px 10px 0;padding:12px 14px;border-radius:16px;color:#fff;font-size:14px;font-weight:700;background:linear-gradient(135deg,#ff3d54,#ff8a00);box-shadow:0 6px 22px rgba(255,61,84,.55)';
    hd.after(bn);
  }
  const t=h('div',null,'📢 PENGUMUMAN ADMIN\n'+text),x=h('button',null,'✕');
  t.style.cssText='flex:1;min-width:0;white-space:pre-wrap;overflow-wrap:anywhere;max-height:22vh;overflow:auto';
  x.style.cssText='border:0;background:none;color:#fff;font-size:18px;cursor:pointer';x.setAttribute('aria-label','Tutup pengumuman');
  x.onclick=()=>{try{localStorage.setItem('rc_ann',annCfg.ts)}catch(e){}bn.remove()};
  bn.textContent='';bn.append(t,x);
}
async function annSave(text,btn){
  btn.disabled=true;
  try{await db.doc('appcfg/announce').set({text,by:uid,ts:Date.now()});toast(text?'Pengumuman dikirim':'Pengumuman dihapus')}
  catch(e){toast('Gagal: '+(e.code||'error'))}
  btn.disabled=false;
}
function listenAnn(){db.doc('appcfg/announce').onSnapshot(d=>{annCfg=d.exists?d.data():{};annPaint()},()=>{})}
function listenGeneral(){db.doc('appcfg/general').onSnapshot(d=>{genCfg=d.exists?d.data():{};if(ready)render()},()=>{})}
function listenGroups(){db.collection('groups').where('members','array-contains',uid).onSnapshot(sn=>{gErr='';myG={};sn.docs.forEach(x=>{myG[x.id]=x.data()});if(ready)render()},e=>{gErr=e.code||e.message;toast('Grup tidak aktif: '+gErr);if(ready)render()})}
function plusMenu(an){
  floatMenu([['userplus','Tambah kontak',addContact],['users','Buat grup',createGroup]],an);
}
function createGroup(){
  const o=h('div','sheet'),box=h('div','sc'),nm=h('input','fld'),list=h('div','res'),btn=h('button','btn','Buat grup'),err=h('div','err'),pick=new Set();
  nm.placeholder='Nama grup';nm.maxLength=30;
  const cs=myC.map(id=>users[id]).filter(Boolean).sort((a,c)=>a.name.localeCompare(c.name));
  if(!cs.length)list.append(h('div','empty','Tambahkan kontak dulu lewat menu + lalu Tambah kontak.'));
  cs.forEach(u=>{
    const r=rowEl(u,u.about||'','',0,()=>{}),ck=h('span','ck');
    r.onclick=()=>{if(pick.has(u.uid))pick.delete(u.uid);else pick.add(u.uid);ck.classList.toggle('on',pick.has(u.uid))};
    r.append(ck);list.append(r);
  });
  btn.onclick=async()=>{
    const name=nm.value.trim();
    if(name.length<2){err.textContent='Nama grup minimal 2 karakter';return}
    if(!pick.size){err.textContent='Pilih minimal 1 anggota';return}
    btn.disabled=true;err.textContent='';
    try{
      const data={name,members:[uid].concat(Array.from(pick)),owner:uid,color:COLORS[Math.floor(Math.random()*COLORS.length)],ts:Date.now()};
      const ref=await db.collection('groups').add(data);myG[ref.id]=data;
      o.remove();tab='chats';openChatId('g:'+ref.id);
    }catch(e){err.textContent='Gagal: '+(e.code||e.message);btn.disabled=false}
  };
  o.onclick=e=>{if(e.target===o)o.remove()};
  box.append(h('h2',null,'Buat grup'),nm,h('div','tm','Pilih anggota dari kontak'),list,err,btn);o.append(box);document.body.append(o);
}
/* ===== Pengaturan: font emoji, font huruf, ukuran, tema, bunyi ===== */
let WALL='';
let S={bub:'default',bubMe:'',bubOt:'',emoji:'ios',font:'system',size:'normal',theme:'auto',sound:true,eName:'',fName:'',wall:'gray',glass:true,appMode:false,fs:false,fsAuto:true,lockBack:true,lang:'id',autoClean:false,autoMs:604800000,v:2};
try{Object.assign(S,JSON.parse(localStorage.getItem('rc_set')||'{}'))}catch(e){}
if(!S.v||S.v<2){if(S.emoji==='system')S.emoji='ios';S.glass=true;S.v=2;try{localStorage.setItem('rc_set',JSON.stringify(S))}catch(e){}}
const TEXTF={inter:['Inter','Inter:wght@400;600;700'],poppins:['Poppins','Poppins:wght@400;600;700'],nunito:['Nunito','Nunito:wght@400;600;800'],jakarta:['Plus Jakarta Sans','Plus+Jakarta+Sans:wght@400;600;700'],lora:['Lora','Lora:wght@400;600;700']};
function loadCss(fam){const href='https://fonts.googleapis.com/css2?family='+fam+'&display=swap';if(document.querySelector('link[data-f="'+fam+'"]'))return;const l=document.createElement('link');l.rel='stylesheet';l.href=href;l.dataset.f=fam;document.head.append(l)}
function applySettings(){
  const root=document.documentElement,fam=[];
  if(S.font==='file')fam.push('"RCText"');
  else if(TEXTF[S.font]){loadCss(TEXTF[S.font][1]);fam.push('"'+TEXTF[S.font][0]+'"')}
  fam.push('-apple-system','system-ui','"Segoe UI"','Roboto');
  if(S.emoji==='file')fam.push('"RCEmoji"');
  else if(S.emoji==='noto'){loadCss('Noto+Color+Emoji');fam.push('"Noto Color Emoji"')}
  fam.push('sans-serif');
  root.style.setProperty('--ff',fam.join(','));
  if(window.EIOS)EIOS.set(S.emoji==='ios');
  if(/^#[0-9a-f]{6}$/i.test(S.accent||'')){root.style.setProperty('--g',S.accent);root.style.setProperty('--mn','linear-gradient(135deg,'+S.accent+',color-mix(in srgb,'+S.accent+' 65%,#000))');root.setAttribute('data-acc','')}
  else{root.style.removeProperty('--g');root.style.removeProperty('--mn');root.removeAttribute('data-acc')}
  root.setAttribute('data-style',S.style==='neo'?'neo':'glass');
  /* Bubble chat: gaya + warna sendiri/lawan */
  {const hx=/^#[0-9a-f]{6}$/i,lum=c=>{const n=parseInt(c.slice(1),16),r=n>>16&255,g=n>>8&255,b=n&255;return(.299*r+.587*g+.114*b)/255};
   root.setAttribute('data-bub',S.bub||'default');
   if(hx.test(S.bubMe||'')){root.style.setProperty('--bmc',S.bubMe);root.style.setProperty('--bmt',lum(S.bubMe)>.62?'#111':'#fff');root.setAttribute('data-bmc','')}
   else{root.style.removeProperty('--bmc');root.style.removeProperty('--bmt');root.removeAttribute('data-bmc')}
   if(hx.test(S.bubOt||'')){root.style.setProperty('--boc',S.bubOt);root.style.setProperty('--bot',lum(S.bubOt)>.62?'#111':'#fff');root.setAttribute('data-boc','')}
   else{root.style.removeProperty('--boc');root.style.removeProperty('--bot');root.removeAttribute('data-boc')}}
  root.style.setProperty('--bs',{small:'14px',normal:'15.5px',large:'18px'}[S.size]||'15.5px');
  if(S.theme==='light'||S.theme==='dark')root.setAttribute('data-theme',S.theme);else root.removeAttribute('data-theme');
  const dark=S.theme==='dark'||(S.theme!=='light'&&matchMedia('(prefers-color-scheme: dark)').matches);
  const pal={gray:['#e4e6e9','#16171a'],green:['#dcebe2','#0f1a14'],blue:['#dce6f1','#0f161d']}[S.wall]||['#e4e6e9','#16171a'];
  root.style.setProperty('--wall0',dark?pal[1]:pal[0]);
  root.style.setProperty('--ov',dark?'rgba(0,0,0,.55)':'rgba(255,255,255,.55)');
  const photo=S.wall==='photo'&&!!WALL;
  root.setAttribute('data-wall',S.wall==='abstract'?'abstract':photo?'photo':'solid');
  /* Mode Aplikasi: UI mengecil (~400 dpi), liquid glass & animasi mati */
  if(S.appMode)root.setAttribute('data-app','');else root.removeAttribute('data-app');
  if(S.glass&&!S.appMode&&S.style!=='neo')root.removeAttribute('data-lite');else root.setAttribute('data-lite','');
  const vp=document.querySelector('meta[name=viewport]'),vz=S.appMode?'0.85':'1';
  if(vp&&window._vz!==vz){window._vz=vz;vp.setAttribute('content','width=device-width, initial-scale='+vz+(S.appMode?', minimum-scale='+vz:'')+', maximum-scale='+vz+', user-scalable=no, viewport-fit=cover')}
  const bg=document.getElementById('bgx');
  if(bg){if(photo){bg.style.backgroundImage='url("'+WALL+'")';bg.classList.add('ph')}else{bg.style.backgroundImage='';bg.classList.remove('ph')}}
}
try{matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>applySettings())}catch(e){}
function idb(){return new Promise((ok,no)=>{const r=indexedDB.open('rc',1);r.onupgradeneeded=()=>r.result.createObjectStore('f');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})}
async function fput(k,v){const d=await idb();return new Promise((ok,no)=>{const t=d.transaction('f','readwrite');t.objectStore('f').put(v,k);t.oncomplete=ok;t.onerror=()=>no(t.error)})}
async function fget(k){const d=await idb();return new Promise((ok,no)=>{const q=d.transaction('f').objectStore('f').get(k);q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)})}
async function addFont(name,buf){
  const ff=new FontFace(name,buf);await ff.load();
  const old=[];document.fonts.forEach(f=>{if(f.family===name||f.family==='"'+name+'"')old.push(f)});old.forEach(f=>document.fonts.delete(f));
  document.fonts.add(ff);
}
async function fontFromZip(buf){
  const dv=new DataView(buf),u8=new Uint8Array(buf),dec=new TextDecoder();
  let e=-1;for(let i=buf.byteLength-22;i>=Math.max(0,buf.byteLength-65557);i--){if(dv.getUint32(i,true)===0x06054b50){e=i;break}}
  if(e<0)throw new Error('Zip tidak valid');
  const n=dv.getUint16(e+10,true);let p=dv.getUint32(e+16,true),best=null;
  for(let i=0;i<n;i++){
    if(dv.getUint32(p,true)!==0x02014b50)break;
    const method=dv.getUint16(p+10,true),csize=dv.getUint32(p+20,true),usize=dv.getUint32(p+24,true),nl=dv.getUint16(p+28,true),el=dv.getUint16(p+30,true),cl=dv.getUint16(p+32,true),off=dv.getUint32(p+42,true);
    const name=dec.decode(u8.subarray(p+46,p+46+nl));p+=46+nl+el+cl;
    if(/\.(ttf|otf|woff2?)$/i.test(name)&&(!best||usize>best.usize))best={name,method,csize,usize,off};
  }
  if(!best)throw new Error('Tidak ada file font di dalam zip');
  const start=best.off+30+dv.getUint16(best.off+26,true)+dv.getUint16(best.off+28,true),data=u8.subarray(start,start+best.csize);
  if(best.method===0)return{name:best.name,buf:data.slice().buffer};
  if(best.method!==8||typeof DecompressionStream==='undefined')throw new Error('Zip ini belum didukung, ekstrak dulu');
  const out=await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer();
  return{name:best.name,buf:out};
}
async function loadFont(kind,file){
  let buf=await file.arrayBuffer(),name=file.name;
  if(/\.zip$/i.test(name)||(new Uint8Array(buf,0,2)[0]===80&&new Uint8Array(buf,0,2)[1]===75)){const z=await fontFromZip(buf);buf=z.buf;name=z.name.split('/').pop()}
  await addFont(kind==='emoji'?'RCEmoji':'RCText',buf);
  try{await fput(kind,buf)}catch(e){}
  if(kind==='emoji'){S.emoji='file';S.eName=name}else{S.font='file';S.fName=name}
}
applySettings();
(async()=>{
  for(const k of ['emoji','text']){
    if((k==='emoji'&&S.emoji==='file')||(k==='text'&&S.font==='file')){
      try{const b=await fget(k);if(b)await addFont(k==='emoji'?'RCEmoji':'RCText',b)}catch(e){}
    }
  }
  if(S.wall==='photo'){try{WALL=(await fget('wall'))||''}catch(e){}}
  applySettings();
})();
function moreMenu(an){
  floatMenu([['gear','Pengaturan',settings],['fs','Layar penuh',toggleFs],['user','Profil saya',()=>{tab='profile';buildMain()}]],an);
}
function settings(){
  screen='settings';app.textContent='';
  const hd=h('div','ch'),bk=h('button','bk'),body=h('div','spg');
  bk.append(ico('back'));bk.onclick=()=>buildMain();
  hd.append(bk,h('div','nm','Pengaturan'));app.append(hd,body);
  const save=()=>{try{localStorage.setItem('rc_set',JSON.stringify(S))}catch(e){}applySettings()};
  const section=t=>{const w=h('div','ss'),c=h('div','scard');w.append(h('div','sh',t),c);body.append(w);return c};
  const seg=(card,label,opts,get,set)=>{
    const r=h('div','sl col'),sg=h('div','seg');r.append(h('div','lb',label),sg);
    opts.forEach(([k,l])=>{const b=h('button','sgb'+(get()===k?' on':''),l);b.onclick=()=>{set(k);save();[...sg.children].forEach(x=>x.classList.toggle('on',x===b))};sg.append(b)});
    card.append(r);
  };
  const toggle=(card,label,sub,get,set)=>{
    const r=h('div','sl'),t=h('div'),b=h('button','tg'+(get()?' on':''));
    t.append(h('div','lb',label));if(sub)t.append(h('div','sb2',sub));b.append(h('span','kn'));
    b.onclick=()=>{set(!get());save();b.classList.toggle('on',get())};r.append(t,b);card.append(r);
  };
  const radios=(card,opts,key,file)=>{
    const rows=[],mark=()=>rows.forEach(x=>x.r.classList.toggle('on',x.k===S[key]));
    opts.forEach(([k,l])=>{const r=h('button','sl rd');r.append(h('span','lb',l),h('span','ckm'));r.onclick=()=>{S[key]=k;save();mark()};rows.push({r,k});card.append(r)});
    if(file){
      const r=h('button','sl rd'),lb=h('span','lb'),fi=h('input'),text=()=>file.label+(file.name()?': '+file.name().slice(0,22):'…');
      lb.textContent=text();r.append(lb,h('span','ckm'));fi.type='file';fi.hidden=true;if(file.accept)fi.accept=file.accept;
      r.onclick=()=>fi.click();
      fi.onchange=async()=>{const f=fi.files[0];fi.value='';if(!f)return;lb.textContent='Memuat…';try{await file.load(f);save();lb.textContent=text();mark()}catch(e){lb.textContent=((e&&e.message)||'Gagal memuat').slice(0,40)}};
      rows.push({r,k:file.k});card.append(r,fi);
    }
    mark();
  };
  const am=section('Mode Aplikasi');
  toggle(am,'Mode Aplikasi','Tampilan mengecil (±400 dpi), efek kaca (liquid glass) dan animasi dimatikan agar lebih ringan',()=>!!S.appMode,v=>{S.appMode=v;toast(v?'Mode Aplikasi aktif':'Mode Aplikasi dimatikan')});
  const pv0=section('Pratinjau');
  const pr=h('div','sl pvc','Halo, apa kabar? 😀❤️👍🔥');pv0.append(pr);
  const look=section('Tampilan');
  seg(look,'Tema',[['auto','Otomatis'],['light','Terang'],['dark','Gelap']],()=>S.theme,k=>{S.theme=k});
  seg(look,'Gaya',[['glass','Liquid glass'],['neo','Neo brutalism']],()=>S.style==='neo'?'neo':'glass',k=>{S.style=k;if(k==='glass')S.glass=true});
  {const r=h('div','sl col'),w=h('div','swz'),pk=h('input');
    const set=c=>{S.accent=c;save();applySettings();[...w.children].forEach(x=>x.classList.toggle('on',x.dataset.c===c))};
    ['','#2481ff','#8b5cf6','#ec4899','#ef4444','#f97316','#14b8a6'].forEach(c=>{const b=h('button',(S.accent||'')===c?'on':'');b.dataset.c=c;b.style.background=c||'#21c063';b.setAttribute('aria-label',c||'Hijau bawaan');b.onclick=()=>set(c);w.append(b)});
    pk.type='color';pk.value=S.accent||'#21c063';pk.setAttribute('aria-label','Warna sendiri');pk.oninput=()=>set(pk.value);w.append(pk);
    r.append(h('div','lb','Warna tema'),w);look.append(r);}
  toggle(look,'Efek kaca (blur)','Lebih indah, tapi lebih berat di HP lama',()=>S.glass,v=>{S.glass=v});
  toggle(look,'Ingat layar penuh','Hanya tombol layar penuh yang menutupnya; ketuk layar sekali untuk memulihkan',()=>S.fsAuto!==false,v=>{S.fsAuto=v});
  toggle(look,'Kunci tombol kembali','Tombol kembali HP tidak menutup aplikasi (saat layar penuh atau terpasang)',()=>S.lockBack!==false,v=>{S.lockBack=v;if(v)armBack()});
  radios(section('Wallpaper'),[['gray','Abu-abu'],['green','Hijau lembut'],['blue','Biru lembut'],['abstract','Abstrak (animasi)']],'wall',
    {k:'photo',label:'Foto dari galeri',accept:'image/*',name:()=>S.wall==='photo'&&WALL?'terpilih':'',load:async f=>{const d=await shrink(f,1080,.7);await fput('wall',d);WALL=d;S.wall='photo'}});
  const bub=section('Bubble chat');
  {const pv=h('div','sl col bpv'),x1=h('div','b','Halo! Gimana kabarmu?'),x2=h('div','b me','Baik, kamu sendiri? 😀');
    x1.append(h('small',null,'10.21'));x2.append(h('small',null,'10.22'));pv.append(x1,x2);bub.append(pv)}
  radios(bub,[['default','Bawaan'],['wa','Klasik (ala WhatsApp)'],['round','Bulat'],['square','Kotak'],['outline','Garis tepi'],['neon','Neon menyala'],['glossy','Mengilap (3D)']],'bub');
  const bsw=(label,key,list)=>{const r=h('div','sl col'),w=h('div','swz'),pk=h('input');
    const set=c=>{S[key]=c;save();[...w.children].forEach(x=>x.classList&&x.classList.toggle('on',x.dataset&&x.dataset.c===c))};
    list.forEach(c=>{const b=h('button',(S[key]||'')===c?'on':'');b.dataset.c=c;b.style.background=c||'linear-gradient(135deg,#ccc 50%,#888 50%)';b.setAttribute('aria-label',c||'Bawaan');b.onclick=()=>set(c);w.append(b)});
    pk.type='color';pk.value=S[key]||'#21c063';pk.setAttribute('aria-label','Warna sendiri');pk.oninput=()=>set(pk.value);w.append(pk);
    r.append(h('div','lb',label),w);bub.append(r)};
  bsw('Warna bubble saya','bubMe',['','#2481ff','#8b5cf6','#ec4899','#ef4444','#f97316','#14b8a6','#111827']);
  bsw('Warna bubble lawan','bubOt',['','#ffffff','#e5e7eb','#fde68a','#bbf7d0','#bfdbfe','#312e81','#1f2937']);
  {const rs=h('button','sl'),t=h('span','lb','Setel ulang bubble');rs.append(t);rs.onclick=()=>{S.bub='default';S.bubMe='';S.bubOt='';save();settings();toast('Bubble dikembalikan ke bawaan')};bub.append(rs)}
  const txt=section('Teks');
  seg(txt,'Ukuran teks pesan',[['small','Kecil'],['normal','Normal'],['large','Besar']],()=>S.size,k=>{S.size=k});
  radios(section('Font huruf'),[['system','Bawaan perangkat'],['inter','Inter'],['poppins','Poppins'],['nunito','Nunito'],['jakarta','Plus Jakarta Sans'],['lora','Lora']],'font',
    {k:'file',label:'Dari file',name:()=>S.fName,load:f=>loadFont('text',f)});
  radios(section('Font emoji'),[['ios','iOS (Apple)'],['system','Bawaan perangkat'],['noto','Noto Color Emoji']],'emoji',
    {k:'file',label:'Dari file',name:()=>S.eName,load:f=>loadFont('emoji',f)});
  const lgc=section('Bahasa aplikasi');
  radios(lgc,[['id','Bahasa Indonesia'],['en','English']],'lang');
  lgc.querySelectorAll('.rd').forEach(b=>b.addEventListener('click',()=>{if((S.lang||'id')!==window.LANG)setTimeout(()=>location.reload(),250)}));
  const acl=section('Pesan sementara otomatis');
  toggle(acl,'Pesan sementara otomatis','Bersihkan otomatis pesan lama di perangkat ini. Nonaktif secara default.',()=>!!S.autoClean,v=>{S.autoClean=v;refilter()});
  seg(acl,'Hapus setelah',[[86400000,'24 jam'],[604800000,'7 hari'],[2592000000,'30 hari']],()=>S.autoMs||604800000,k=>{S.autoMs=k;refilter()});
  const snd=section('Suara dan notifikasi');
  toggle(snd,'Bunyi pesan dan dering',null,()=>S.sound,v=>{S.sound=v});
  const nr=h('button','sl'),ns=h('span','tm');nr.append(h('span','lb','Notifikasi pesan'),ns);
  const st=()=>{ns.textContent=!('Notification' in window)?'Tidak didukung':Notification.permission==='granted'?'Aktif · ketuk untuk tes':Notification.permission==='denied'?'Diblokir':'Ketuk untuk mengaktifkan'};
  nr.onclick=async()=>{
    if(!('Notification' in window)){toast('Browser ini tidak mendukung notifikasi');return}
    if(Notification.permission==='default')await Notification.requestPermission();
    if(Notification.permission==='granted')showSys('RafChat','Notifikasi berhasil ✓','test');
    else if(Notification.permission==='denied')toast('Izinkan notifikasi lewat pengaturan situs di browser');
    st();
  };
  st();snd.append(nr);
  body.append(h('div','tm','File font dan foto wallpaper hanya disimpan di perangkat ini dan tidak diunggah ke mana pun.'));
}
/* ===== Balas pesan (geser), pesan suara, layar penuh ===== */
let replyTo=null,curAudio=null;
function safeAudio(u){return typeof u==='string'&&u.length<900000&&/^data:audio\/(webm|mp4|ogg|mpeg|aac|x-m4a)(;codecs=[\w.,-]+)?;base64,[A-Za-z0-9+\/=]+$/.test(u)}
function withReply(d){if(cx&&cx.ttl>0&&d.chat===openChat&&!d.exp)d.exp=(d.ts||Date.now())+cx.ttl;if(replyTo){d.reply={from:replyTo.from,text:replyTo.text};replyTo=null;const e=$('#rpb');if(e){e.hidden=true;e.textContent=''}}return d}
function setReply(m){
  const e=$('#rpb');if(!e)return;
  replyTo={from:m.from,text:String(pv(m)).slice(0,100)};
  const nm=m.from===uid?'Kamu':((users[m.from]||{}).name||'Pengguna'),x=h('button','rpx'),box=h('div','rpm');
  x.append(ico('close'));x.onclick=()=>{replyTo=null;e.hidden=true;e.textContent=''};
  box.append(h('div','qn',nm),h('div','qx',replyTo.text));
  e.textContent='';e.append(box,x);e.hidden=false;
  const i=$('#msgin');if(i)i.focus();if(navigator.vibrate)navigator.vibrate(15);
}
function swipeReply(b,m){
  let x0=0,y0=0,dx=0,on=false;
  b.addEventListener('touchstart',e=>{const t=e.touches[0];x0=t.clientX;y0=t.clientY;dx=0;on=true},{passive:true});
  b.addEventListener('touchmove',e=>{
    if(!on)return;const t=e.touches[0];dx=t.clientX-x0;const dy=t.clientY-y0;
    if(Math.abs(dy)>14&&Math.abs(dy)>Math.abs(dx)){on=false;b.style.transform='';b.classList.remove('sw');return}
    if(dx>0){b.style.transform='translateX('+Math.min(dx,80)+'px)';b.classList.toggle('sw',dx>55)}
  },{passive:true});
  const end=()=>{b.style.transition='transform .2s';b.style.transform='';b.classList.remove('sw');setTimeout(()=>{b.style.transition=''},220);if(on&&dx>55)setReply(m);on=false;dx=0};
  b.addEventListener('touchend',end);b.addEventListener('touchcancel',()=>{on=false;end()});
  b.addEventListener('dblclick',()=>setReply(m));
}
function vnEl(m){
  const w=h('div','vn'),b=h('button','vb'),bar=h('div','vbar'),f=h('div','vf'),t=h('span','vt',fmt(m.dur||0)),a=new Audio();
  a.preload='none';a.src=m.url;bar.append(f);w.append(b,bar,t);
  const icon=p=>{b.textContent='';b.append(ico(p?'pause':'play'))};icon(false);
  b.onclick=()=>{if(a.paused){if(curAudio&&curAudio!==a)curAudio.pause();curAudio=a;a.play().catch(()=>toast('Tidak bisa memutar suara'))}else a.pause()};
  a.onplay=()=>icon(true);a.onpause=()=>icon(false);
  a.onended=()=>{icon(false);f.style.width='0';t.textContent=fmt(m.dur||0)};
  a.ontimeupdate=()=>{const d=m.dur||a.duration||1;f.style.width=Math.min(100,a.currentTime/d*100)+'%';t.textContent=fmt(Math.round(a.currentTime))};
  bar.onclick=e=>{const r=bar.getBoundingClientRect(),d=m.dur||a.duration;if(d&&isFinite(d)){try{a.currentTime=Math.max(0,Math.min(d,(e.clientX-r.left)/r.width*d))}catch(x){}}};
  return w;
}
async function startVN(){
  if(!window.MediaRecorder||!navigator.mediaDevices){toast(window.MediaRecorder?mediaErr(null,false):'Browser belum mendukung rekam suara');return}
  if(cur){toast('Selesaikan panggilan dulu');return}
  const cp=document.querySelector('.cp');if(!cp||cp.classList.contains('recording'))return;
  const stream=await getMic();if(!stream)return;
  const mt=['audio/webm;codecs=opus','audio/mp4','audio/ogg;codecs=opus'].find(x=>MediaRecorder.isTypeSupported(x))||'';
  let rec;try{rec=new MediaRecorder(stream,mt?{mimeType:mt,audioBitsPerSecond:24000}:{audioBitsPerSecond:24000})}catch(e){stream.getTracks().forEach(x=>x.stop());toast('Rekam suara gagal');return}
  const chunks=[],chat=openChat,t0=Date.now();let send=false;
  rec.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};
  const bar=h('div','rec'),tm=h('span','rt','00:00'),cancel=h('button','rb','Batal'),ok=h('button','rb go');
  ok.append(ico('send'));bar.append(h('span','rdot'),tm,cancel,ok);cp.classList.add('recording');cp.append(bar);
  const stop=v=>{send=v;if(rec.state!=='inactive')rec.stop()};
  cancel.onclick=()=>stop(false);ok.onclick=()=>stop(true);
  const tick=setInterval(()=>{const sec=Math.round((Date.now()-t0)/1000);tm.textContent=fmt(sec);if(sec>=60)stop(true)},500);
  rec.onstop=async()=>{
    clearInterval(tick);stream.getTracks().forEach(x=>x.stop());bar.remove();cp.classList.remove('recording');
    if(!send)return;
    const blob=new Blob(chunks,{type:rec.mimeType||mt||'audio/webm'}),dur=Math.max(1,Math.round((Date.now()-t0)/1000));
    if(blob.size<600){toast('Rekaman terlalu pendek');return}
    try{
      const d=await new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=()=>rej(r.error);r.readAsDataURL(blob)});
      if(!safeAudio(d)){toast(d.length>=900000?'Rekaman terlalu panjang':'Format rekaman tidak didukung');return}
      await db.collection('msgs').add(withReply({chat,from:uid,text:'',type:'audio',url:d,dur,ts:Date.now()}));sendSnd();
    }catch(e){toast('Gagal mengirim: '+(e.code||e.message))}
  };
  rec.start(250);
}
function inFs(){return !!(document.fullscreenElement||document.webkitFullscreenElement)}
function keepFs(v){S.fs=v;try{localStorage.setItem('rc_set',JSON.stringify(S))}catch(e){}}
function enterFs(){
  const el=document.documentElement,r=el.requestFullscreen||el.webkitRequestFullscreen;
  if(!r)return false;
  try{const p=r.call(el);if(p&&p.catch)p.catch(()=>{});return true}catch(e){return false}
}
function toggleFs(){
  const d=document;
  if(inFs()){btnExit=true;setTimeout(()=>{btnExit=false},1200);keepFs(false);(d.exitFullscreen||d.webkitExitFullscreen).call(d);return}
  if(!enterFs()){toast('Layar penuh tidak didukung. Di iPhone: Bagikan > Tambah ke Layar Utama');return}
  keepFs(true);
}
let shownAt=0;
document.addEventListener('visibilitychange',()=>{
  if(document.visibilityState==='visible'){shownAt=Date.now();if(S.fs&&S.fsAuto!==false&&!inFs())toast('Ketuk layar untuk kembali ke layar penuh')}
});
document.addEventListener('click',e=>{
  if(!(S.fs&&S.fsAuto!==false)||inFs())return;
  if(e.target&&e.target.closest&&e.target.closest('#fsb,.mi'))return;
  enterFs();
},true);
['fullscreenchange','webkitfullscreenchange'].forEach(ev=>document.addEventListener(ev,()=>{
  const b=$('#fsb');if(b){b.textContent='';b.append(ico(inFs()?'exitfs':'fs'))}
  if(inFs()){if(!armedFs){armedFs=true;armBack()}}
  else{armedFs=false;if(S.fs&&S.fsAuto!==false&&!btnExit&&document.visibilityState==='visible'){toast('Ketuk layar untuk kembali ke layar penuh');enterFs()}}
}));
/* ===== Kunci tombol kembali (layar penuh atau aplikasi terpasang) ===== */
let btnExit=false,armedFs=false;
function lockOn(){return S.lockBack!==false&&(inFs()||matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches)}
function armBack(){try{history.pushState({rc:1},'')}catch(e){}}
function backAction(){
  if(sel){exitSel();return}
  if(document.getElementById('sv')){closeStories();return}
  const top=document.querySelector('.sheet,.zm,.mp,.pfp,.cam');
  if(top){if(top._close)top._close();else top.remove();return}
  if(document.getElementById('call'))return;
  if(screen==='settings'){buildMain();return}
  if(openChat){reads[openChat]=Date.now();saveReads();openChat=null;render();return}
  if(screen==='main'&&tab!=='chats'){tab='chats';buildMain();return}
}
window.addEventListener('popstate',()=>{if(!lockOn())return;armBack();backAction()});
if(lockOn())armBack();
/* ===== Profil orang dan info grup ===== */
function groupPage(o,box,id){
  const i=chatInfo(id),g=id==='general'?null:myG[id.slice(2)];
  const bk=h('button','pfb');bk.append(ico('back'));bk.onclick=()=>o.remove();
  const tr=h('div','pftr'),b=h('button','pft');b.append(ico('chat'),h('span',null,'Pesan'));b.onclick=()=>{o.remove();tab='chats';openChatId(id)};tr.append(b);
  o.append(profHero({name:i.name,photo:i.photo,color:'#128c7e',about:g?(g.members||[]).length+' anggota':'Semua pengguna ada di sini'},false),bk,tr,box,h('div','pfsp'));
  document.body.append(o);
}
function openInfo(id){
  if(id==='general'){showGeneral();return}
  if(id.startsWith('g:'))showGroup(id.slice(2));else showProfile(id.split('|').find(x=>x!==uid));
}
function profHero(u,isMe){
  const w=h('div','pfh'+(isMe?' me':'')),cv=h('div','pfc'),rg=h('div','pfr'),av=avatar(u),nm=h('div','pfn'),n1=h('span',null,u.name||'Pengguna'),ph=safePhoto(u.photo);
  cv.style.background='linear-gradient(135deg,'+(u.color||COLORS[0])+',#0b1d17)';
  if(safeCover(u.cover)){const im=h('div','pfi cov');im.style.backgroundImage='url("'+u.cover+'")';cv.append(im)}
  else if(ph){const im=h('div','pfi');im.style.backgroundImage='url("'+u.photo+'")';cv.append(im)}
  av.classList.add('big');if(ph){av.style.cursor='zoom-in';av.onclick=()=>zoom(u.photo)}
  rg.append(av);applyFx(n1,u);nm.append(n1);
  if(badgeOf(u)||isStaff(u))nm.append(vipTag(u));
  {const tt=titleTag(u);if(tt)nm.append(tt)}
  w.append(cv,rg,nm);
  if(isMe){const eb=h('button','pfe');eb.append(ico('camera'),h('span',null,'Ganti sampul'));eb.onclick=coverMenu;w.append(eb)}
  if(u.rid)w.append(h('div','pfs','ID '+u.rid));
  if(!isMe){const pt=presence(u);if(pt)w.append(h('div','pfq'+(pt==='online'?' onl':''),pt))}
  if(u.about)w.append(h('div','pfa',u.about));
  return w;
}
async function setCover(val){
  try{
    await db.doc('users/'+uid).set({cover:val},{merge:true});
    toast(val&&val.constructor===String?'Sampul diperbarui':'Sampul dihapus');
  }catch(e){toast('Gagal menyimpan sampul: '+(e.code||e.message))}
}
function coverMenu(){
  const it=[['image','Pilih foto sampul',()=>pickFile('image/*',async f=>{busy('Memproses foto…');try{const d=await coverPhoto(f);await setCover(d)}catch(e){toast(e.message||'Gagal memproses foto')}finally{busy('')}})]];
  if(me&&me.cover)it.push(['trash','Hapus sampul',()=>setCover(firebase.firestore.FieldValue.delete()),true]);
  actionSheet(it,h('h2',null,'Foto sampul'));
}
function updHero(){
  const w=$('#pfhero');if(!w||!me)return;
  const sig=JSON.stringify([me.name,me.about,(me.photo||'').length,(me.cover||'').length,me.color,me.rid,badgeOf(me),me.frame,me.nameFx,me.title,me.gelar]);
  if(w._sig===sig)return;
  const n=profHero(me,true);n.id='pfhero';n._sig=sig;w.replaceWith(n);const pg=document.querySelector('.pfp[data-me]');if(pg){const old=pg.querySelector('.pfh');if(old)old.replaceWith(profHero(me,true))}
}
function showProfile(id){
  const isMe=id===uid,u=users[id]||(isMe?me:null)||{name:'Pengguna'},o=h('div','pfp'),close=()=>o.remove();if(isMe)o.dataset.me='1';
  const bk=h('button','pfb');bk.append(ico('back'));bk.onclick=close;
  o.append(profHero(u,isMe),bk);
  const tile=(i,t,fn)=>{const b=h('button','pft');b.append(ico(i),h('span',null,t));b.onclick=fn;return b};
  const tog=on=>{const g=h('span','pfg'+(on?' on':''));g.append(h('i'));return g};
  const row=(i,t,right,fn,cls)=>{const r=h('button','pfl'+(fn?'':' st')+(cls?' '+cls:''));r.append(ico(i),h('span','pfx',t));if(right)r.append(right);if(fn)r.onclick=fn;return r};
  const tr=h('div','pftr');
  if(!isMe){
    const go=f=>{close();tab='chats';openChatId(dmId(id));if(f)f()};
    tr.append(tile('chat','Pesan',()=>go()),tile('phone','Telepon',()=>go(()=>startCall(id))),tile('video','Video',()=>go(()=>startCall(id,true))));
    const has=myC.includes(id),bl=blocked.includes(id),cid=dmId(id);
    const doContact=async()=>{try{await saveContacts(has?myC.filter(x=>x!==id):myC.concat(id));close();showProfile(id)}catch(e){toast('Gagal menyimpan kontak')}};
    const doBlock=()=>{saveBlocked(bl?blocked.filter(x=>x!==id):blocked.concat(id));close();toast(bl?'Blokir dibuka':'Kontak diblokir')};
    const mo=h('button','pfb r');mo.append(ico('more'));
    mo.onclick=()=>actionSheet([[has?'trash':'userplus',has?'Hapus kontak':'Tambah kontak',doContact,has],['close',bl?'Buka blokir':'Blokir kontak',doBlock,!bl]],h('h2',null,u.name||'Pengguna'));
    o.append(mo);
    o.append(tr,h('div','pfsec','Pengaturan'));
    const pg=tog(pins.includes(cid));
    o.append(row('star','Sematkan obrolan',pg,()=>{const on=!pins.includes(cid);savePins(on?pins.concat(cid):pins.filter(x=>x!==cid));pg.classList.toggle('on',on)}));
    o.append(row(has?'trash':'userplus',has?'Hapus kontak':'Tambah kontak',null,doContact));
    o.append(row('close',bl?'Buka blokir':'Blokir kontak',null,doBlock,bl?'':'dg'));
    if(isOwnerMe()&&u.role!=='owner'&&!isStaff(u))o.append(u.banned?row('userplus','Buka ban akun ini',null,()=>actionSheet([['userplus','Ya, buka ban',async()=>{try{await unban(id);toast('Ban dibuka')}catch(e){toast('Gagal: '+(e.code||e.message))}}]],h('h2',null,'Buka ban akun ini?')),''):row('close','Ban akun ini',null,()=>banSheet(id),'dg'));
    if(isPro(me)&&u.role!=='owner'&&!isStaff(u))o.append(u.kicked?row('close','Sudah dikick dari Grup Umum'):row('close','Ajukan kick (butuh bukti)',null,()=>kickSheet(id),'dg'));
  }else{
    tr.append(tile('edit','Edit profil',()=>{close();tab='profile';buildMain()}),tile('camera','Status kamera',()=>{close();openCamera(storyFromFile)}));
    o.append(tr);
  }
  o.append(h('div','pfsp'));
  document.body.append(o);
}
function showGeneral(){
  const o=h('div','pfp'),box=h('div','gpbox'),info=chatInfo('general'),av=avatar(info),adm=isOwnerMe();
  av.classList.add('big');if(safePhoto(info.photo)){av.style.cursor='zoom-in';av.onclick=()=>zoom(info.photo)}
  
  if(canAnn()){
    const tx=h('input','fld'),kirim=h('button','mini','📢 Kirim pengumuman'),hapus=h('button','mini ghost','Hapus pengumuman');
    tx.placeholder='Tulis pengumuman admin';tx.maxLength=200;tx.value=annCfg.text||'';
    kirim.onclick=()=>{const v=tx.value.trim();if(v)annSave(v,kirim)};
    hapus.onclick=()=>{tx.value='';annSave('',hapus)};
    box.append(tx,kirim,hapus);
  }
  if(adm){
    const fi=h('input'),pick=h('button','mini','Ganti foto grup'),nm=h('input','fld'),sv=h('button','mini ghost','Simpan nama');
    fi.type='file';fi.accept='image/*';fi.hidden=true;nm.value=info.name;nm.maxLength=30;
    const save=async d=>{await db.doc('appcfg/general').set(d,{merge:true});genCfg=Object.assign({},genCfg,d);o.remove();showGeneral();render()};
    pick.onclick=()=>fi.click();
    fi.onchange=async()=>{const f=fi.files[0];fi.value='';if(!f)return;pick.textContent='Memuat…';try{await save({photo:await squarePhoto(f,224,.8)})}catch(e){pick.textContent='Gagal: '+(e.code||e.message)}};
    sv.onclick=async()=>{const n=nm.value.trim();if(n.length<2)return;sv.disabled=true;try{await save({name:n})}catch(e){sv.textContent='Gagal: '+(e.code||'error');sv.disabled=false}};
    box.append(pick,fi,nm,sv);
  }else box.append(h('div','tm','Hanya akun OWNER yang bisa mengganti nama & foto grup. Akunmu bukan owner.'));
  {const all=Object.assign({},users);if(me)all[uid]=me;
    const kind=u=>badgeOf(u)==='owner'?'owner':isPro(u)?'adminpro':isAdm(u)?'admin':badgeOf(u);
    const rank=id=>({owner:0,adminpro:1,admin:2,vip:3,'':4})[kind(all[id])];
    const ids=Object.keys(all).filter(id=>all[id]&&all[id].name).sort((x,y)=>rank(x)-rank(y)||all[x].name.localeCompare(all[y].name));
    const list=h('div','res');list.append(h('div','tm','Anggota ('+ids.length+')'));
    ids.forEach(id=>{const u=all[id],k=kind(u),r=rowEl(u,id===uid?'Kamu':(u.about||''),'',0,()=>{o.remove();showProfile(id)});
      r.append(h('span','role '+(k||'user'),k==='owner'?'Owner':k==='adminpro'?'⚡ Admin Pro':k==='admin'?'🛡️ Admin':k==='vip'?'VIP':'Pengguna'));list.append(r)});
    box.append(list);}
  groupPage(o,box,'general');
}
function showGroup(gid){
  const g=myG[gid];if(!g){toast('Grup tidak ditemukan');return}
  const o=h('div','pfp'),box=h('div','gpbox'),isOwn=g.owner===uid,gad=g.admins||[],admin=isOwn||gad.includes(uid),av=avatar(chatInfo('g:'+gid));
  av.classList.add('big');if(safePhoto(g.photo)){av.style.cursor='zoom-in';av.onclick=()=>zoom(g.photo)}
  
  if(admin){
    const fi=h('input'),pick=h('button','mini','Ganti foto grup'),nm=h('input','fld'),sv=h('button','mini ghost','Simpan nama');
    fi.type='file';fi.accept='image/*';fi.hidden=true;nm.value=g.name;nm.maxLength=30;
    pick.onclick=()=>fi.click();
    fi.onchange=async()=>{const f=fi.files[0];fi.value='';if(!f)return;pick.textContent='Memuat…';try{const d=await squarePhoto(f,224,.8);await db.doc('groups/'+gid).update({photo:d});myG[gid]=Object.assign({},g,{photo:d});o.remove();showGroup(gid);render()}catch(e){pick.textContent='Gagal: '+(e.code||e.message)}};
    sv.onclick=async()=>{const n=nm.value.trim();if(n.length<2)return;sv.disabled=true;try{await db.doc('groups/'+gid).update({name:n});myG[gid]=Object.assign({},myG[gid],{name:n});o.remove();showGroup(gid);render()}catch(e){sv.textContent='Gagal';sv.disabled=false}};
    box.append(pick,fi,nm,sv);
  }
  gExtras(gid,g,box,admin,()=>{o.remove();showGroup(gid)});
  const list=h('div','res');list.append(h('div','tm','Admin dan anggota'));
  const setAdmins=async(arr,msg)=>{try{await db.doc('groups/'+gid).update({admins:arr});myG[gid]=Object.assign({},myG[gid],{admins:arr});o.remove();showGroup(gid);toast(msg)}catch(e){toast('Gagal: '+(e.code||'error'))}};
  (g.members||[]).slice().sort((a,b)=>((b===g.owner)-(a===g.owner))||((gad.includes(b))-(gad.includes(a)))).forEach(id=>{
    const u=users[id]||{name:'Pengguna'},isA=gad.includes(id),nm=u.name||'Pengguna';
    const go=()=>{
      if(!admin||id===uid||id===g.owner){o.remove();showProfile(id);return}
      const it=[['user','Lihat profil',()=>{o.remove();showProfile(id)}]];
      if(!isA)it.push(['userplus','Jadikan admin grup',()=>setAdmins(gad.concat(id),nm+' sekarang admin grup')]);
      else if(isOwn)it.push(['trash','Cabut dari admin',()=>setAdmins(gad.filter(x=>x!==id),nm+' bukan admin lagi'),true]);
      actionSheet(it,h('h2',null,nm));
    };
    const r=rowEl(u,id===uid?'Kamu':(u.about||''),'',0,go);
    if(id===g.owner)r.append(h('span','adm','Pemilik'));else if(isA)r.append(h('span','adm','Admin'));list.append(r);
  });
  box.append(list);groupPage(o,box,'g:'+gid);
}
/* ===== Cerita (story) ala Facebook ===== */
let stories=[],sErr='',seenS={},svTimer=null,vwSent={};
try{seenS=JSON.parse(localStorage.getItem('rc_seen')||'{}')}catch(e){}
const BGS=['linear-gradient(135deg,#5cf2a0,#0ea5a0)','linear-gradient(135deg,#8e44ad,#3498db)','linear-gradient(135deg,#f093fb,#f5576c)','linear-gradient(135deg,#fa709a,#fee140)','linear-gradient(135deg,#434343,#000)','linear-gradient(135deg,#1f7aec,#12b886)'];
function markSeen(id){if(seenS[id])return;seenS[id]=1;try{localStorage.setItem('rc_seen',JSON.stringify(seenS))}catch(e){}}
function userStories(u){const n=Date.now();return stories.filter(x=>x.uid===u&&x.exp>n).sort((a,b)=>a.ts-b.ts)}
function listenStories(){
  db.collection('stories').where('exp','>',Date.now()).onSnapshot(sn=>{
    sErr='';stories=sn.docs.map(x=>Object.assign({id:x.id},x.data()));
    if(ready&&screen==='main'&&!document.getElementById('sv'))fillBody();
  },e=>{sErr=e.code||e.message});
}
function bgUrl(u){return safeUrl(u)&&!/["')\s]/.test(u)?'url("'+u+'")':''}
function storyOrder(){
  const lastTs=u=>{const L=userStories(u);return L[L.length-1].ts},unseen=u=>userStories(u).some(x=>!seenS[x.id]);
  const ids=Object.keys(users).filter(u=>u!==uid&&userStories(u).length);
  ids.sort((a,c)=>(unseen(c)-unseen(a))||((myC.includes(c)-myC.includes(a)))||(lastTs(c)-lastTs(a)));
  return (userStories(uid).length?[uid]:[]).concat(ids);
}
function storyGrid(b){
  if(sErr){const r=h('div','nb');r.append(h('span',null,'Cerita tidak aktif: '+sErr));b.append(r)}
  const g=h('div','stg'),add=h('div','stc add'),t=avatar(me),pl=h('div','spl');
  t.classList.add('stt');pl.append(ico('plus'));
  add.append(t,pl,h('div','sn2','Buat cerita'));add.onclick=storyCreate;g.append(add);
  const unseen=u=>userStories(u).some(x=>!seenS[x.id]),order=storyOrder();
  order.forEach(u=>{
    const L=userStories(u),last=L[L.length-1],peer=u===uid?me:users[u],c=h('div','stc');
    if(last.type==='image'&&bgUrl(last.url))c.style.backgroundImage=bgUrl(last.url);
    else if(last.type==='text'){c.style.background=BGS[last.bg%BGS.length]||BGS[0];c.append(h('div','stx',String(last.text||'').slice(0,60)))}
    else{c.style.background='#111';const pi=h('div','stx');pi.append(ico('video'));c.append(pi)}
    const ring=h('div','ring'+(unseen(u)?'':' seen'));ring.append(avatar(peer));
    c.append(h('div','ov'),ring,h('div','sn2',u===uid?'Cerita kamu':(peer.name||'')));
    c.onclick=()=>viewStories(order,order.indexOf(u));g.append(c);
  });
  b.append(g);
  if(!order.length)b.append(h('div','empty','Belum ada cerita. Bagikan yang pertama!'));
  b.append(h('div','tm stn','Cerita hilang setelah 24 jam dan terlihat oleh semua pengguna RafChat.'));
  chSection(b);
}
function closeStories(){clearTimeout(svTimer);svTimer=null;const o=document.getElementById('sv');if(o)o.remove();if(ready&&screen==='main')fillBody()}
function viewStories(order,ui){
  closeStories();const o=h('div','sv');o.id='sv';document.body.append(o);
  let u=ui,i=0;
  const first=()=>{const k=userStories(order[u]).findIndex(x=>!seenS[x.id]);return k<0?0:k};
  i=first();
  let show;
  const next=()=>{const L=userStories(order[u]);if(i<L.length-1){i++;show()}else if(u<order.length-1){u++;i=first();show()}else closeStories()};
  const prev=()=>{if(i>0){i--;show()}else if(u>0){u--;i=0;show()}else show()};
  show=()=>{
    clearTimeout(svTimer);o.textContent='';
    const L=userStories(order[u]);
    if(!L.length){if(u<order.length-1){u++;i=first();show()}else closeStories();return}
    if(i>=L.length)i=L.length-1;
    const s=L[i],mineS=order[u]===uid,peer=mineS?me:(users[order[u]]||{name:'Pengguna'});
    markSeen(s.id);
    /* catat penonton ke server (hanya untuk cerita orang lain) */
    if(!mineS&&!(s.vw&&s.vw[uid])&&!vwSent[s.id]){vwSent[s.id]=1;try{db.collection('stories').doc(s.id).update(new firebase.firestore.FieldPath('vw',uid),Date.now()).catch(()=>{})}catch(e){}}
    const pb=h('div','spb');let fill=null;
    L.forEach((_,k)=>{const sg=h('div','sps'),f=h('div','spf');if(k<i)f.style.width='100%';if(k===i)fill=f;sg.append(f);pb.append(sg)});
    const hd=h('div','svh'),cl=h('button','svx'),who=h('div','svn');
    cl.append(ico('close'));cl.onclick=e=>{e.stopPropagation();closeStories()};
    who.append(h('div',null,mineS?'Cerita kamu':(peer.name||'Pengguna')),h('small',null,tf(s.ts)));hd.append(avatar(peer),who);
    if(mineS){const del=h('button','svx');del.append(ico('trash'));del.onclick=async e=>{e.stopPropagation();try{await db.collection('stories').doc(s.id).delete();stories=stories.filter(x=>x.id!==s.id);show()}catch(x){toast('Gagal menghapus cerita')}};hd.append(del)}
    hd.append(cl);
    const body=h('div','svb');
    let paused=false;
    const run=ms=>{if(paused)return;fill.style.transition='width '+ms+'ms linear';requestAnimationFrame(()=>requestAnimationFrame(()=>{fill.style.width='100%'}));svTimer=setTimeout(next,ms)};
    if(s.type==='image'){const im=h('img');im.src=safeUrl(s.url)?s.url:'';body.append(im);run(5500)}
    else if(s.type==='text'){body.style.background=BGS[s.bg%BGS.length]||BGS[0];body.append(h('div','svt',s.text||''));run(5500)}
    else{
      const v=h('video');v.playsInline=true;v.autoplay=true;v.src=safeUrl(s.url)?s.url:'';
      v.onloadedmetadata=()=>run(Math.min(30000,Math.max(2000,(v.duration||8)*1000)));
      v.onended=next;v.onerror=()=>{svTimer=setTimeout(next,2000)};
      const pl=v.play();if(pl&&pl.catch)pl.catch(()=>{v.muted=true;v.play().catch(()=>{})});
      body.append(v);
    }
    const zone=h('div','svz');zone.onclick=e=>{const r=zone.getBoundingClientRect();if(e.clientX-r.left<r.width*.33)prev();else next()};
    o.append(body);if(s.type!=='text'&&s.text)o.append(h('div','svc',s.text));o.append(pb,hd,zone);
    if(mineS){
      const vc=x=>Object.entries((x&&x.vw)||{}).filter(([k])=>k!==uid).sort((a,b)=>b[1]-a[1]),cur=()=>stories.find(x=>x.id===s.id)||s;
      const cp0=o.querySelector('.svc');if(cp0)cp0.style.bottom='calc(70px + env(safe-area-inset-bottom,0px))';
      const vb=h('button','svv','👁 '+vc(cur()).length);vb.setAttribute('aria-label','Dilihat oleh');
      vb.onclick=e=>{
        e.stopPropagation();
        paused=true;clearTimeout(svTimer);fill.style.width=getComputedStyle(fill).width;fill.style.transition='none';
        const vid2=body.querySelector('video');if(vid2)vid2.pause();
        const L2=vc(cur()),sh=h('div','svw'),bx=h('div','svwb'),top=h('div','svwh'),xb=h('button','svx');
        xb.append(ico('close'));top.append(h('b',null,'Dilihat oleh '+L2.length),xb);bx.append(top);
        if(!L2.length)bx.append(h('div','svwe','Belum ada yang melihat'));
        L2.forEach(([id,t])=>{const pe=users[id]||{name:'Pengguna'},r=h('div','svwr'),n=h('div','svwn');n.append(h('div',null,pe.name||'Pengguna'),h('small',null,tf(t)));r.append(avatar(pe),n);bx.append(r)});
        sh.append(bx);o.append(sh);
        const back=()=>{sh.remove();paused=false;if(vid2){const pp=vid2.play();if(pp&&pp.catch)pp.catch(()=>{})}else run(3000)};
        xb.onclick=ev=>{ev.stopPropagation();back()};sh.onclick=ev=>{if(ev.target===sh)back()};
      };
      o.append(vb);
    }
    if(!mineS&&!blocked.includes(order[u])){
      const bar=h('div'),inp=h('input'),kirim=h('button',null,'Kirim'),to=order[u];
      bar.style.cssText='position:absolute;left:0;right:0;bottom:0;z-index:5;display:flex;gap:8px;padding:10px 12px calc(10px + env(safe-area-inset-bottom,0px));background:rgba(0,0,0,.55)';
      inp.placeholder='Balas status…';inp.maxLength=500;inp.enterKeyHint='send';
      inp.style.cssText='flex:1;min-width:0;border:1px solid rgba(255,255,255,.45);border-radius:999px;padding:11px 16px;font-size:16px;background:rgba(0,0,0,.4);color:#fff;outline:none';
      kirim.style.cssText='border:0;border-radius:999px;padding:0 18px;font-weight:800;background:#21c063;color:#fff;cursor:pointer';
      const cap=o.querySelector('.svc');if(cap)cap.style.bottom='calc(64px + env(safe-area-inset-bottom,0px))';
      const vid=body.querySelector('video');
      inp.onfocus=()=>{paused=true;clearTimeout(svTimer);fill.style.width=getComputedStyle(fill).width;fill.style.transition='none';if(vid){vid.loop=true;vid.pause()}};
      inp.onblur=()=>{if(!inp.isConnected||inp.value.trim())return;paused=false;if(vid){vid.loop=false;const p=vid.play();if(p&&p.catch)p.catch(()=>{})}run(3000)};
      const send=async()=>{
        const text=inp.value.trim();if(!text||kirim.disabled)return;kirim.disabled=true;
        const chat=dmId(to),ts=Date.now(),isi=String(s.text||'').slice(0,80)||(s.type==='video'?'Video':s.type==='image'?'Foto':'');
        try{
          const d={chat,from:uid,text,ts,reply:{from:to,text:'Status: '+isi}};
          const c=await db.doc('chatx/'+chat).get().catch(()=>null),ttl=c&&c.exists&&c.data().ttl;if(ttl>0)d.exp=ts+ttl;
          await db.collection('msgs').add(d);sendSnd();inp.value='';inp.placeholder='Balasan terkirim ✓';inp.blur();
        }catch(e){kirim.textContent='Gagal, coba lagi'}
        kirim.disabled=false;
      };
      kirim.onpointerdown=e=>e.preventDefault();kirim.onclick=send;
      inp.onkeydown=e=>{if(e.key==='Enter')send()};
      bar.append(inp,kirim);o.append(bar);
    }
  };
  show();
}
async function publishStory(d){const n=Date.now();await db.collection('stories').add(Object.assign({uid,text:'',ts:n,exp:n+864e5},d))}
function storyCreate(){
  const o=h('div','sheet'),box=h('div','sc'),cfg=window.CLOUDINARY||{};
  const cloudOk=!!(cfg.cloudName&&cfg.uploadPreset&&!/ISI_/.test(cfg.cloudName+cfg.uploadPreset));
  const item=(i,t,f)=>{const b=h('button','mi');b.append(ico(i),h('span',null,t));b.onclick=f;return b};
  box.append(h('h2',null,'Buat cerita'),
    item('camera','Kamera',()=>{o.remove();openCamera(storyFromFile)}),
    item('image','Foto',()=>{o.remove();pickFile('image/*',f=>captionSheet(f,{title:'Cerita foto',btn:'Bagikan',onSend:async (cap,nf)=>{
      busy('Mengunggah cerita…');
      try{const ff=nf||f;let d=await shrink(ff,720,.72);if(d.length>800000)d=await shrink(ff,540,.6);await publishStory({type:'image',url:d,text:cap});toast('Cerita dibagikan')}
      catch(e){toast((e&&e.message)||'Gagal membagikan')}finally{busy('')}}}))}),
    item('edit','Teks',()=>{o.remove();storyText()}));
  if(cloudOk)box.append(item('video','Video',()=>{o.remove();pickFile('video/*',f=>{
    if(f.size>40*1048576){toast('Video maksimal 40 MB');return}
    captionSheet(f,{title:'Cerita video',btn:'Bagikan',onSend:async cap=>{
      try{const url=await cloud(cfg,'video',f,p=>busy('Mengunggah video '+p+'%'));await publishStory({type:'video',url,text:cap});toast('Cerita dibagikan')}
      catch(e){toast((e&&e.message)||'Gagal membagikan')}finally{busy('')}}})})}));
  else box.append(h('div','tm','Cerita video butuh Cloudinary (lihat README).'));
  o.onclick=e=>{if(e.target===o)o.remove()};o.append(box);document.body.append(o);
}
function storyText(){
  const o=h('div','sheet'),box=h('div','sc'),ta=h('textarea','fld'),pvw=h('div','stpv'),sw=h('div','sw'),btn=h('button','btn','Bagikan'),err=h('div','err');
  let bg=0;ta.placeholder='Tulis sesuatu…';ta.maxLength=200;ta.rows=3;
  const paint=()=>{pvw.style.background=BGS[bg];pvw.textContent=ta.value||'Teks ceritamu'};
  BGS.forEach((g,k)=>{const d=h('button','dot');d.style.background=g;d.onclick=()=>{bg=k;paint()};sw.append(d)});
  ta.oninput=paint;paint();
  btn.onclick=async()=>{const t=ta.value.trim();if(!t){err.textContent='Tulis dulu teksnya';return}btn.disabled=true;try{await publishStory({type:'text',text:t,bg});o.remove();toast('Cerita dibagikan')}catch(e){err.textContent='Gagal: '+(e.code||e.message);btn.disabled=false}};
  box.append(h('h2',null,'Cerita teks'),pvw,sw,ta,err,btn);o.onclick=e=>{if(e.target===o)o.remove()};o.append(box);document.body.append(o);
}
/* ===== Kamera dalam aplikasi (foto dan video) ===== */
P.rule='<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 12h7M9 16h7"/>';
P.shield='<path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>';
function cloudReady(){const c=window.CLOUDINARY||{};return !!(c.cloudName&&c.uploadPreset&&!/ISI_/.test(c.cloudName+c.uploadPreset))}
function nativeCam(cb){const fi=h('input');fi.type='file';fi.accept='image/*';fi.setAttribute('capture','environment');fi.hidden=true;document.body.append(fi);fi.onchange=()=>{const f=fi.files[0];fi.remove();if(f)cb(f)};fi.click()}
function openCamera(cb){
  if(document.querySelector('.cam'))return;
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){nativeCam(cb);return}
  const o=h('div','cam'),vd=h('video'),bar=h('div','camb'),sh=h('button','cams'),fl=ib('flip','camx'),cl=ib('close','camx camc'),md=h('div','camm'),tm=h('div','camt'),rowb=h('div','camr'),sp=h('span','camsp');
  let face='environment',stream=null,rec=null,chunks=[],mode='photo',tick=null,closed=false,t0=0;
  const canVid=cloudReady()&&!!window.MediaRecorder;
  vd.autoplay=true;vd.playsInline=true;vd.muted=true;tm.hidden=true;
  const stop=()=>{if(stream){stream.getTracks().forEach(t=>t.stop());stream=null}};
  const close=()=>{closed=true;clearInterval(tick);try{if(rec&&rec.state!=='inactive'){rec.onstop=null;rec.stop()}}catch(e){}stop();o.remove()};
  o._close=close;
  const start=async()=>{
    stop();
    try{
      const s2=await navigator.mediaDevices.getUserMedia({video:{facingMode:face,width:{ideal:1280},height:{ideal:1280}},audio:mode==='video'});
      if(closed){s2.getTracks().forEach(t=>t.stop());return}
      stream=s2;vd.srcObject=s2;vd.style.transform=face==='user'?'scaleX(-1)':'none';
    }catch(e){close();toast(e&&e.name==='NotAllowedError'?'Izin kamera ditolak. Aktifkan lewat pengaturan browser.':'Kamera tidak bisa dibuka')}
  };
  const shot=()=>{
    if(!vd.videoWidth)return;
    const c=document.createElement('canvas');c.width=vd.videoWidth;c.height=vd.videoHeight;const x=c.getContext('2d');
    if(face==='user'){x.translate(c.width,0);x.scale(-1,1)}
    x.drawImage(vd,0,0);
    c.toBlob(b=>{if(!b)return;const f=new File([b],'kamera-'+Date.now()+'.jpg',{type:'image/jpeg'});close();cb(f)},'image/jpeg',.9);
  };
  const recStop=()=>{if(rec&&rec.state==='recording')rec.stop()};
  const recStart=()=>{
    if(!stream)return;
    const mt=['video/mp4','video/webm;codecs=vp8,opus','video/webm'].find(x=>MediaRecorder.isTypeSupported(x))||'';
    try{rec=new MediaRecorder(stream,mt?{mimeType:mt}:{})}catch(e){toast('Rekam video gagal');return}
    chunks=[];rec.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};
    rec.onstop=()=>{
      clearInterval(tick);if(closed)return;
      const type=(rec.mimeType||mt||'video/webm').split(';')[0],b=new Blob(chunks,{type});
      if(b.size<1000){toast('Video terlalu pendek');sh.classList.remove('rec');tm.hidden=true;return}
      const f=new File([b],'kamera-'+Date.now()+(type.includes('mp4')?'.mp4':'.webm'),{type});close();cb(f);
    };
    rec.start();t0=Date.now();sh.classList.add('rec');tm.hidden=false;tm.textContent='00:00';
    tick=setInterval(()=>{const n=Math.floor((Date.now()-t0)/1000);tm.textContent=fmt(n);if(n>=30)recStop()},250);
  };
  sh.onclick=()=>{if(mode==='photo')shot();else if(rec&&rec.state==='recording')recStop();else recStart()};
  fl.onclick=()=>{if(rec&&rec.state==='recording')return;face=face==='user'?'environment':'user';start()};
  cl.onclick=close;
  const setMode=m=>{if(rec&&rec.state==='recording')return;mode=m;sh.classList.toggle('vid',m==='video');[...md.children].forEach(b=>b.classList.toggle('on',b.dataset.m===m));start()};
  if(canVid){[['photo','Foto'],['video','Video']].forEach(([m,l])=>{const b=h('button',m==='photo'?'on':'',l);b.dataset.m=m;b.onclick=()=>setMode(m);md.append(b)});bar.append(md)}
  rowb.append(sp,sh,fl);bar.append(rowb);o.append(vd,cl,tm,bar);document.body.append(o);start();
}
function storyFromFile(f){
  const cfg=window.CLOUDINARY||{};
  if(f.type.startsWith('video/')){
    if(!cloudReady()){toast('Cerita video butuh Cloudinary (lihat README)');return}
    if(f.size>40*1048576){toast('Video maksimal 40 MB');return}
    captionSheet(f,{title:'Cerita video',btn:'Bagikan',onSend:async cap=>{
      try{const url=await cloud(cfg,'video',f,p=>busy('Mengunggah video '+p+'%'));await publishStory({type:'video',url,text:cap});toast('Cerita dibagikan')}
      catch(e){toast((e&&e.message)||'Gagal membagikan')}finally{busy('')}}});
    return;
  }
  captionSheet(f,{title:'Cerita foto',btn:'Bagikan',onSend:async(cap,nf)=>{
    busy('Mengunggah cerita…');
    try{const ff=nf||f;let d=await shrink(ff,720,.72);if(d.length>800000)d=await shrink(ff,540,.6);await publishStory({type:'image',url:d,text:cap});toast('Cerita dibagikan')}
    catch(e){toast((e&&e.message)||'Gagal membagikan')}finally{busy('')}}});
}
/* ===== Izin dan peraturan grup (diatur admin) ===== */
function gPerm(chat){
  if(chat==='general'&&me&&me.kicked)return{admin:false,onlyAdmin:true,noMedia:true,kicked:true,rules:''};
  if(typeof chat!=='string'||!chat.startsWith('g:'))return null;
  const g=myG[chat.slice(2)];if(!g)return null;
  return{admin:g.owner===uid||(g.admins||[]).includes(uid),onlyAdmin:!!g.onlyAdmin,noMedia:!!g.noMedia,rules:typeof g.rules==='string'?g.rules.trim():''};
}
function gCan(kind){
  const p=gPerm(openChat);if(!p||p.admin)return true;
  if(p.onlyAdmin){toast(p.kicked?'Kamu sudah dikick dari Grup Umum':'Hanya admin yang bisa mengirim pesan di grup ini');return false}
  if(kind==='media'&&p.noMedia){toast('Admin menonaktifkan kiriman foto, video, dokumen, dan suara');return false}
  return true;
}
function gRulesSeen(){try{return JSON.parse(localStorage.getItem('rc_grl')||'{}')}catch(e){return{}}}
function gPaint(){
  annPaint();
  const cp=document.querySelector('.cp'),inp=$('#msgin');if(!cp||!openChat)return;
  const p=gPerm(openChat),ro=!!(p&&!p.admin&&p.onlyAdmin);
  cp.classList.toggle('gro',ro);
  if(inp){inp.disabled=ro;inp.placeholder=ro?(p.kicked?'Kamu sudah dikick dari Grup Umum':'Hanya admin yang bisa mengirim pesan'):'Ketik pesan'}
  let bn=document.getElementById('grl');
  const gid=openChat.startsWith('g:')?openChat.slice(2):'',seen=gRulesSeen();
  const show=!!(p&&p.rules&&seen[gid]!==p.rules);
  if(!show){if(bn)bn.remove();return}
  if(!bn){
    bn=h('div','grl');bn.id='grl';
    const t=h('span'),x=h('button',null,'✕');bn.append(ico('rule'),t,x);
    bn.onclick=e=>{if(e.target===x)return;showGroup(gid)};
    x.onclick=()=>{const s2=gRulesSeen(),q2=gPerm(openChat);s2[gid]=q2?q2.rules:'';try{localStorage.setItem('rc_grl',JSON.stringify(s2))}catch(e){}bn.remove()};
    const hd=document.querySelector('.ch');if(hd)hd.after(bn);
  }
  bn.querySelector('span').textContent='Peraturan grup: '+p.rules.replace(/\s+/g,' ');
}
function groupAddAdmin(gid,done){
  const g=myG[gid];if(!g)return;const gad=g.admins||[];
  const o=h('div','sheet'),box=h('div','sc'),list=h('div','res'),pick=new Set(),btn=h('button','btn','Jadikan admin');
  (g.members||[]).filter(id=>id!==g.owner&&!gad.includes(id)).forEach(id=>{
    const u=users[id]||{name:'Pengguna'},r=rowEl(u,u.about||'','',0,()=>{}),ck=h('span','ck');
    r.onclick=()=>{if(pick.has(id))pick.delete(id);else pick.add(id);ck.classList.toggle('on',pick.has(id))};r.append(ck);list.append(r);
  });
  if(!list.children.length)list.append(h('div','empty','Semua anggota sudah jadi admin.'));
  btn.onclick=async()=>{
    if(!pick.size)return;btn.disabled=true;
    const arr=gad.concat(Array.from(pick)).slice(0,20);
    try{await db.doc('groups/'+gid).update({admins:arr});myG[gid]=Object.assign({},myG[gid],{admins:arr});o.remove();toast('Admin ditambahkan');done()}
    catch(e){toast('Gagal: '+(e.code||'error'));btn.disabled=false}
  };
  o.onclick=e=>{if(e.target===o)o.remove()};box.append(h('h2',null,'Tambah admin'),list,btn);o.append(box);document.body.append(o);
}
function gExtras(gid,g,box,admin,reopen){
  const upd=async(d,msg,btn,after)=>{
    if(btn)btn.disabled=true;
    try{await db.doc('groups/'+gid).update(d);myG[gid]=Object.assign({},myG[gid],d);toast(msg);gPaint();if(after)after()}
    catch(e){toast('Gagal: '+(e.code||'error'))}
    if(btn)btn.disabled=false;
  };
  const rl=typeof g.rules==='string'?g.rules.trim():'';
  const rc=h('div','grc');rc.append(h('div','grh','Peraturan grup'));
  if(admin){
    const ta=h('textarea','fld'),sr=h('button','mini ghost','Simpan peraturan');
    ta.rows=4;ta.maxLength=500;ta.placeholder='Tulis peraturan grup (maks. 500 huruf)';ta.value=rl;
    sr.onclick=()=>upd({rules:ta.value.trim()},'Peraturan disimpan',sr);
    rc.append(ta,sr);
  }else rc.append(h('div','grt',rl||'Belum ada peraturan grup.'));
  box.append(rc);
  if(!admin)return;
  const pc=h('div','grc');pc.append(h('div','grh','Izin grup'));
  const tg=(label,key,invert)=>{
    const sw=h('span','pfg'),r=h('button','pfl');sw.append(h('i'));
    const val=()=>invert?!g[key]:!!g[key];
    sw.classList.toggle('on',val());
    r.append(h('span','pfx',label),sw);
    r.onclick=()=>{const nv=invert?val():!val();upd({[key]:nv},'Izin diperbarui',null,()=>{g=myG[gid]||g;sw.classList.toggle('on',val())})};
    pc.append(r);
  };
  tg('Hanya admin yang bisa kirim pesan','onlyAdmin',false);
  tg('Anggota boleh kirim foto, video, dokumen, dan suara','noMedia',true);
  const ab=h('button','mini','Tambah admin');ab.style.alignSelf='center';ab.onclick=()=>groupAddAdmin(gid,reopen);
  pc.append(ab);box.append(pc);
}
['gesturestart','gesturechange','gestureend'].forEach(ev=>document.addEventListener(ev,e=>e.preventDefault()));
init();

/* Cegah menu bawaan browser (blok teks / telusuri Google) saat tahan lama, kecuali di kolom ketik */
document.addEventListener('contextmenu',e=>{if(!e.target.closest('input,textarea,[contenteditable="true"]'))e.preventDefault()});
document.addEventListener('selectstart',e=>{if(!e.target.closest||!e.target.closest('input,textarea,[contenteditable="true"]'))e.preventDefault()});

/* Pengaman terakhir: kalau teks tetap tersorot di luar kolom ketik, langsung dibatalkan */
document.addEventListener('selectionchange',()=>{
  const a=document.activeElement;if(a&&(a.tagName==='INPUT'||a.tagName==='TEXTAREA'))return;
  const s=window.getSelection&&window.getSelection();if(s&&!s.isCollapsed)s.removeAllRanges();
}); 