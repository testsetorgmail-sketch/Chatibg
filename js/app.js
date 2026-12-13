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
shop:'<path d="M4 9.5 5.6 4.5h12.8L20 9.5"/><path d="M4 9.5a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0"/><path d="M5.5 12.5V20h13v-7.5"/><path d="M10 20v-4.5h4V20"/>',
sticker:'<path d="M5 4h10l4 4v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"/><path d="M15 4v4h4"/><circle cx="9" cy="12" r="1"/><circle cx="14" cy="12" r="1"/><path d="M8.5 16c1.8 1.4 4.2 1.4 6 0"/>'
});
function ico(k){const s=h('span','i');s.innerHTML='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+P[k]+'</svg>';return s}
function ib(k,c){const b=h('button','ic'+(c?' '+c:''));b.append(ico(k));return b}
function logo(){const d=h('div','logo');d.innerHTML='<svg viewBox="0 0 96 96" width="92" height="92"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5cf2a0"/><stop offset="1" stop-color="#0ea5a0"/></linearGradient></defs><path d="M48 8C72 8 88 26 88 46S72 84 48 84c-5 0-9-.8-13-2.2L14 88l6-18C13 63 8 55 8 46 8 26 24 8 48 8Z" fill="url(#lg)"/><g fill="#fff"><circle cx="32" cy="46" r="5"><animate attributeName="r" values="5;7;5" dur="1.6s" repeatCount="indefinite"/></circle><circle cx="48" cy="46" r="5"><animate attributeName="r" values="5;7;5" dur="1.6s" begin=".25s" repeatCount="indefinite"/></circle><circle cx="64" cy="46" r="5"><animate attributeName="r" values="5;7;5" dur="1.6s" begin=".5s" repeatCount="indefinite"/></circle></g></svg>';return d}
if(matchMedia('(prefers-reduced-motion:reduce)').matches)document.querySelectorAll('#bgx animate').forEach(a=>a.remove());
function say(t){app.textContent='';app.append(h('div','empty',t))}
function tf(ts){const d=new Date(ts),n=new Date();return d.toDateString()===n.toDateString()?d.toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'}).replace(':','.'):d.toLocaleDateString('id-ID',{day:'numeric',month:'short'})}
function safePhoto(p){return typeof p==='string'&&p.length<80000&&/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(p)}
function avatar(u){const a=h('div','av');a.style.background=u.color||COLORS[0];if(safePhoto(u.photo)){a.classList.add('ph');const i=h('img');i.src=u.photo;i.alt='';a.append(i)}else a.textContent=(u.name||'?')[0].toUpperCase();return a}
function squarePhoto(file,size,q){return new Promise((ok,no)=>{const im=new Image(),u=URL.createObjectURL(file);im.onload=()=>{const m=Math.min(im.width,im.height),c=document.createElement('canvas');c.width=c.height=size;c.getContext('2d').drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,size,size);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',q))};im.onerror=()=>no(new Error('Foto tidak bisa dibaca'));im.src=u})}
function chatInfo(id){if(id==='general')return{id,name:'Grup Umum',color:'#128c7e',group:true,about:'Semua pengguna ada di sini'};if(id.startsWith('g:')){const g=myG[id.slice(2)]||{};return{id,name:g.name||'Grup',color:g.color||COLORS[0],group:true,photo:g.photo,about:g.members?g.members.length+' anggota':''}}const o=id.split('|').find(x=>x!==uid);const u=users[o]||{name:'Pengguna',color:COLORS[7]};return{...u,id,other:o}}
function vipOn(u){return !!(u&&u.vipUntil>Date.now())}
function badgeOf(u){return u&&u.role==='owner'?'owner':(u&&(u.vip||vipOn(u))?'vip':'')}
const SEALP="M12.0 0.6L12.4 0.7L12.7 0.9L13.1 1.3L13.3 1.8L13.6 2.0L14.0 2.2L14.3 2.2L14.7 2.0L15.1 1.7L15.6 1.5L16.0 1.4L16.4 1.5L16.7 1.7L16.9 2.0L17.1 2.5L17.2 3.1L17.3 3.4L17.6 3.7L17.9 3.8L18.3 3.8L18.8 3.7L19.3 3.6L19.7 3.7L20.1 3.9L20.3 4.3L20.4 4.7L20.3 5.2L20.2 5.7L20.2 6.1L20.3 6.4L20.6 6.7L20.9 6.8L21.5 6.9L22.0 7.1L22.3 7.3L22.5 7.6L22.6 8.0L22.5 8.4L22.3 8.9L22.0 9.3L21.8 9.7L21.8 10.0L22.0 10.4L22.2 10.7L22.7 10.9L23.1 11.3L23.3 11.6L23.4 12.0L23.3 12.4L23.1 12.7L22.7 13.1L22.2 13.3L22.0 13.6L21.8 14.0L21.8 14.3L22.0 14.7L22.3 15.1L22.5 15.6L22.6 16.0L22.5 16.4L22.3 16.7L22.0 16.9L21.5 17.1L20.9 17.2L20.6 17.3L20.3 17.6L20.2 17.9L20.2 18.3L20.3 18.8L20.4 19.3L20.3 19.7L20.1 20.1L19.7 20.3L19.3 20.4L18.8 20.3L18.3 20.2L17.9 20.2L17.6 20.3L17.3 20.6L17.2 20.9L17.1 21.5L16.9 22.0L16.7 22.3L16.4 22.5L16.0 22.6L15.6 22.5L15.1 22.3L14.7 22.0L14.3 21.8L14.0 21.8L13.6 22.0L13.3 22.2L13.1 22.7L12.7 23.1L12.4 23.3L12.0 23.4L11.6 23.3L11.3 23.1L10.9 22.7L10.7 22.2L10.4 22.0L10.0 21.8L9.7 21.8L9.3 22.0L8.9 22.3L8.4 22.5L8.0 22.6L7.6 22.5L7.3 22.3L7.1 22.0L6.9 21.5L6.8 20.9L6.7 20.6L6.4 20.3L6.1 20.2L5.7 20.2L5.2 20.3L4.7 20.4L4.3 20.3L3.9 20.1L3.7 19.7L3.6 19.3L3.7 18.8L3.8 18.3L3.8 17.9L3.7 17.6L3.4 17.3L3.1 17.2L2.5 17.1L2.0 16.9L1.7 16.7L1.5 16.4L1.4 16.0L1.5 15.6L1.7 15.1L2.0 14.7L2.2 14.3L2.2 14.0L2.0 13.6L1.8 13.3L1.3 13.1L0.9 12.7L0.7 12.4L0.6 12.0L0.7 11.6L0.9 11.3L1.3 10.9L1.8 10.7L2.0 10.4L2.2 10.0L2.2 9.7L2.0 9.3L1.7 8.9L1.5 8.4L1.4 8.0L1.5 7.6L1.7 7.3L2.0 7.1L2.5 6.9L3.1 6.8L3.4 6.7L3.7 6.4L3.8 6.1L3.8 5.7L3.7 5.2L3.6 4.7L3.7 4.3L3.9 3.9L4.3 3.7L4.7 3.6L5.2 3.7L5.7 3.8L6.1 3.8L6.4 3.7L6.7 3.4L6.8 3.1L6.9 2.5L7.1 2.0L7.3 1.7L7.6 1.5L8.0 1.4L8.4 1.5L8.9 1.7L9.3 2.0L9.7 2.2L10.0 2.2L10.4 2.0L10.7 1.8L10.9 1.3L11.3 0.9L11.6 0.7Z";let SG=0;
function sealSvg(k,sz){
  const id='sg'+(++SG),c=k==='owner'?['#c58bff','#7a2cf0']:['#3aa7ff','#0a62ff'];
  return '<svg viewBox="0 0 24 24" width="'+sz+'" height="'+sz+'" aria-hidden="true"><defs><linearGradient id="'+id+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+c[0]+'"/><stop offset="1" stop-color="'+c[1]+'"/></linearGradient></defs><path d="'+SEALP+'" fill="url(#'+id+')"/><path d="M5.6 12.1L10 16.5L18.4 7.6" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
}
function badgeText(k){return k==='owner'?'Verified':'VIP'}
function badgeHtml(k){return sealSvg(k==='owner'?'owner':'vip',22)+'<span>'+badgeText(k)+'</span>'}
function setVipb(el,k){el.className='vipb vb'+(k==='owner'?' ow2':'');el.innerHTML=badgeHtml(k)}
function vipTag(u){
  const k=badgeOf(u),b=h('span','vipm');
  b.innerHTML=sealSvg(k,'1.15em');
  b.style.cssText='margin-left:5px;display:inline-flex;align-items:center;vertical-align:middle;flex:none;font-size:inherit;filter:drop-shadow(0 1px 4px '+(k==='owner'?'rgba(122,44,240,.5)':'rgba(10,98,255,.5)')+')';
  b.title=k==='owner'?'Verified':'VIP';b.setAttribute('aria-label',b.title);return b;
}
function nameEl(u,cls){const e=h('div',cls||'nm',u.name);if(badgeOf(u))e.append(vipTag(u));return e}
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

function visMsg(m){if(hid[m.id])return false;if(m.exp&&m.exp<Date.now())return false;if(blocked.length&&m.from!==uid&&blocked.includes(m.from)&&isDm(m.chat))return false;return true}
function refilter(){msgs=rawMsgs.filter(visMsg)}
function blockedChat(c){const i=chatInfo(c);return !!(i.other&&blocked.includes(i.other))}
function savePins(next){pins=next;fillBody();return db.doc('contacts/'+uid).set({list:Array.from(new Set(myC)),pins},{merge:true}).catch(()=>toast('Gagal menyimpan sematan'))}
function saveBlocked(next){blocked=next;refilter();render();syncBlk();return db.doc('contacts/'+uid).set({list:Array.from(new Set(myC)),blocked},{merge:true}).catch(()=>toast('Gagal menyimpan blokir'))}
/* ===== Online dan terakhir dilihat ===== */
function seenTxt(ts){const d=new Date(ts),n=new Date(),y=new Date(n.getTime()-864e5),t=d.toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'}).replace(':','.');return d.toDateString()===n.toDateString()?'hari ini pukul '+t:d.toDateString()===y.toDateString()?'kemarin pukul '+t:d.toLocaleDateString('id-ID',{day:'numeric',month:'short'})+' pukul '+t}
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
  const f=firebase.firestore.FieldValue,set=t=>db.doc('chatx/'+openChat).set({ttl:t?t:f.delete()},{merge:true}).then(()=>toast(t?'Pesan sementara aktif':'Pesan sementara dimatikan')).catch(e=>toast('Gagal: '+(e.code||'error')));
  floatMenu([['timer','24 jam',()=>set(86400000)],['timer','7 hari',()=>set(604800000)],['close','Matikan',()=>set(0)]],an,'Pesan sementara');
}
function chatMenu(an){
  const it=[['search','Cari di chat',toggleChatSearch],['star','Pesan berbintang',starList],['timer','Pesan sementara',()=>ttlMenu(an)],['down','Ekspor chat',exportChat]];
  if(cx&&cx.pin)it.push(['pin','Lepas sematan pesan',()=>pinMsg({id:cx.pin.id},true)]);
  floatMenu(it,an,chatInfo(openChat).name);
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
  x.onclick=()=>{editing=null;e.hidden=true;e.textContent='';i.value=''};
  box.append(h('div','qn','Edit pesan'),h('div','qx',String(m.text).slice(0,100)));
  e.textContent='';e.append(box,x);e.hidden=false;i.value=m.text;i.focus();
}
function delLocal(m){hid[m.id]=1;try{localStorage.setItem('rc_hid',JSON.stringify(hid))}catch(e){}msgs=msgs.filter(x=>x.id!==m.id);render();toast('Pesan dihapus dari perangkatmu')}
async function delAll(m){
  const f=firebase.firestore.FieldValue,u={del:true,text:''};
  ['url','name','size','dur','poll','votes','lat','lng','cuid','cname','reply','mentions'].forEach(k=>{if(m[k]!==undefined)u[k]=f.delete()});
  try{await db.collection('msgs').doc(m.id).update(u);toast('Pesan dihapus untuk semua')}catch(e){toast('Gagal menghapus: '+(e.code||'error'))}
}
function delMsg(m){
  if(!(m.from===uid&&m.id)){delLocal(m);return}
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
function stickerEl(m){if(!safeUrl(m.url))return document.createTextNode('[stiker tidak didukung]');const im=h('img');im.src=m.url;im.alt='Stiker';im.onclick=()=>zoom(m.url);im.onload=()=>{const e=$('#ms');if(e&&e.dataset.stick==='1')e.scrollTop=e.scrollHeight};return im}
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
let stkLib=null,stkLibTs=0,stkTab=(()=>{try{return localStorage.getItem('rc_stkTab')==='fav'?'fav':'explore'}catch(e){return'explore'}})();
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
  const sub=h('div','ssub'),tE=h('button',null,'Jelajahi'),tF=h('button',null,'Favorit'),grid=h('div','ssg');
  tE.type=tF.type='button';sub.append(tE,tF);box.append(sub,grid);
  const send=async u=>{try{await db.collection('msgs').add(withReply({chat,from:uid,type:'sticker',text:'',url:u,ts:Date.now()}));sendSnd()}catch(e){toast('Gagal mengirim stiker: '+(e.code||'error'))}};
  const addTile=(label,fn)=>{const n=h('button','sst sstn');n.type='button';n.append(h('b',null,'+'),h('span',null,label));n.onclick=fn;grid.append(n)};
  const hint=t=>grid.append(h('div','ssh',t));
  function render(){
    const my=++tok;grid.textContent='';
    tE.classList.toggle('on',stkTab==='explore');tF.classList.toggle('on',stkTab==='fav');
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
  tE.onclick=()=>setT('explore');tF.onclick=()=>setT('fav');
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
function dayLabel(ts){const d=new Date(ts),n=new Date(),y=new Date(n.getTime()-864e5);return d.toDateString()===n.toDateString()?'Hari ini':d.toDateString()===y.toDateString()?'Kemarin':d.toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'})}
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
  sc.append(ctr(h('div','tm','Dibuat '+new Date(c.ts).toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'}))));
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
  const lines=L.map(m=>{const d=new Date(m.ts),n=m.from===uid?(me&&me.name)||'Aku':((users[m.from]||{}).name||'Pengguna');return '['+d.toLocaleDateString('id-ID')+' '+d.toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'})+'] '+n+': '+(m.type&&m.type!=='poll'?pv(m):(m.type==='poll'?'📊 '+m.text:(m.text||'')))});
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
const SHOP_ITEMS=[
  {id:'vip-w',plan:'w',title:'VIP Member Mingguan',desc:'Badge VIP selama 7 hari',price:10000,days:7,img:'img/vip-weekly.jpg'},
  {id:'vip-m',plan:'m',title:'VIP Member Bulanan',desc:'Badge VIP selama 30 hari',price:50000,days:30,img:'img/vip-monthly.jpg'}
];
function rcf(n){return Number(n||0).toLocaleString('id-ID')}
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
  if(me.vip)return 'Kamu member VIP permanen 👑';
  if(vipOn(me)){const left=Math.max(1,Math.ceil((me.vipUntil-Date.now())/864e5));return 'VIP aktif sampai '+new Date(me.vipUntil).toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'})+' · sisa '+left+' hari'}
  return 'Kamu belum jadi member VIP';
}
function buildShop(p){
  const w=h('div','shop');
  const hd=h('div','shh'),ht=h('div');ht.append(h('b',null,'RafChat Shop'),h('span',null,'Tukar coin dengan item spesial'));hd.append(shopLogo(54),ht);
  const wl=h('div','wal');
  const a=h('div','wa'),c=h('span','coin','RC');a.append(c,h('span',null,me&&me.rc!=null?rcf(me.rc):'…'),h('span','wu','RC'));
  const idb=h('button','wid',me&&me.rid?'ID: '+me.rid+' · salin':'Menyiapkan ID…');idb.disabled=!(me&&me.rid);
  idb.onclick=()=>{if(me&&me.rid)copyText(me.rid,'ID disalin')};
  const buy=h('a','btn wbuy','Beli coin');
  buy.href=WA_BUY+(me&&me.rid?'?text='+encodeURIComponent('Halo, saya mau beli coin RafChat.\nID akun: '+me.rid):'');
  buy.target='_blank';buy.rel='noopener noreferrer';
  wl.append(h('div','wl','Saldo coin'),a,idb,buy);
  const st=h('div','shst'+(badgeOf(me)?' on':''),vipLine());
  w.append(hd,wl,h('div','shs','Item'),st);
  SHOP_ITEMS.forEach(it=>{
    const card=h('div','shi'),im=h('img');im.src=it.img;im.alt=it.title;im.loading='lazy';
    const row=h('div','shb'),t=h('div','sht'),b=h('button','mini go','Beli · '+rcf(it.price)+' RC');
    t.append(h('b',null,it.title),h('span',null,it.desc));
    b.onclick=()=>buyConfirm(it);
    row.append(t,b);card.append(im,row);w.append(card);
  });
  p.append(w);
}
function buyConfirm(it){
  if(document.querySelector('.sheet'))return;
  const bal=me&&me.rc!=null?me.rc:0,enough=bal>=it.price;
  const o=h('div','sheet'),box=h('div','sc'),err=h('div','err');
  const ok=h('button','btn',enough?'Beli sekarang':'Saldo tidak cukup'),no=h('button','mini ghost','Batal');
  ok.disabled=!enough;no.style.alignSelf='center';
  box.append(h('h2',null,it.title),h('div','tm shc','Harga '+rcf(it.price)+' RC · Saldo kamu '+rcf(bal)+' RC'));
  if(enough)box.append(h('div','tm shc','Sisa saldo setelah beli: '+rcf(bal-it.price)+' RC'));
  else box.append(h('div','tm shc','Tutup ini lalu tap “Beli coin” untuk isi saldo.'));
  if(vipOn(me))box.append(h('div','tm shc','Masa aktif VIP kamu akan diperpanjang '+it.days+' hari.'));
  box.append(ok,no,err);
  no.onclick=()=>o.remove();o.onclick=e=>{if(e.target===o)o.remove()};
  ok.onclick=async()=>{ok.disabled=true;no.disabled=true;err.textContent='';
    try{await buyVip(it);o.remove();toast('Berhasil! '+it.title+' aktif 👑')}
    catch(e){err.textContent=e.code==='permission-denied'?'Pembelian ditolak. Cek jam perangkat dan pastikan firestore.rules terbaru sudah dipublish':(e.message||'Gagal membeli');ok.disabled=false;no.disabled=false}};
  o.append(box);document.body.append(o);
}
async function buyVip(it){
  const ref=db.doc('users/'+uid);
  await db.runTransaction(async t=>{
    const s=await t.get(ref),d=s.data()||{};
    if(typeof d.rc!=='number'||d.rc<it.price)throw new Error('Saldo RC tidak cukup');
    const now=Date.now(),base=Math.max(now,d.vipUntil||0);
    t.update(ref,{rc:d.rc-it.price,vipUntil:base+it.days*864e5,vipPlan:it.plan,vipAt:now});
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
  Promise.all([claude.use('user'),claude.use('db')]).then(async([u,d])=>{
    if(!u||!d){say('Masuk ke akun Claude untuk memakai RafChat.');return}
    db=d;uid=await u.id();listenCalls();listenGroups();listenStories();startTick();
    db.doc('contacts/'+uid).onSnapshot(c=>{const cd=c.exists?c.data():{};myC=cd.list||[];pins=Array.isArray(cd.pins)?cd.pins:[];blocked=Array.isArray(cd.blocked)?cd.blocked:[];syncBlk();follows=Array.isArray(cd.follows)?cd.follows:[];refilter();if(Array.isArray(cd.arch)){arch=cd.arch;try{localStorage.setItem('rc_arch',JSON.stringify(arch))}catch(e){}}if(ready&&screen==='main')fillBody()},()=>{});
    db.collection('users').onSnapshot(s=>{const prev=users;users={};s.docs.forEach(x=>{const v=x.data();if(v&&v.uid)users[v.uid]=v});me=users[uid]||null;syncBlk();const first=!ready;ready=true;clearTimeout(tm);if(!first&&me&&sameBase(prev,users)){paintTicks();const sb=$('#chsub');if(openChat&&sb)setSub(sb,chatInfo(openChat));return}render();pingSeen(true)},e=>say('Gagal membaca data: '+((e&&(e.code||e.message))||e)));
    db.collection('msgs').orderBy('ts','desc').limit(60).onSnapshot(s=>{rawMsgs=s.docs.map(x=>Object.assign({id:x.id},x.data()));refilter();checkNew();if(ready)render()},()=>{});
  }).catch(e=>say('Gagal terhubung: '+((e&&(e.code||e.message))||e)));
}
function render(){
  if(!ready)return;
  if(openChat){typListen();cxListen()}else{if(typUnsub||lastTypW)typStop();if(cxUn)cxStop()}
  if(!me){if(screen!=='onboard')onboard();return}
  ensureAcct();
  if(screen==='settings')return;
  if(openChat){if(screen!=='chat:'+openChat)buildChat();else fillMsgs();return}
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
/* ===== Login Google (tautkan ke akun anonim, uid & profil tetap) ===== */
const GLOGO='<svg viewBox="0 0 48 48" width="20" height="20"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.7c4.3-4 6.9-9.9 6.9-17.1z"/><path fill="#FBBC05" d="M10.5 28.7A14.5 14.5 0 0 1 9.5 24c0-1.6.3-3.2.8-4.7l-7.9-6.1A24 24 0 0 0 0 24c0 3.9.9 7.5 2.6 10.8l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.7c-2.1 1.4-4.9 2.3-8.5 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"/></svg>';
function gBtn(label,fn){
  const b=h('button','gbtn'),i=h('span','gi');i.innerHTML=GLOGO;b.append(i,h('span',null,label));
  b.onclick=async()=>{if(b.disabled)return;b.disabled=true;b.classList.add('wait');try{await fn()}catch(e){const m=gErrMsg(e);if(m){toast(m);console.error('Google login',e)}}b.disabled=false;b.classList.remove('wait')};
  return b;
}
function gUser(){try{const u=firebase.auth().currentUser;return u&&(u.providerData||[]).find(x=>x.providerId==='google.com')||null}catch(e){return null}}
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
async function googleConnect(askSwitch){
  const A=firebase.auth(),prov=new firebase.auth.GoogleAuthProvider();prov.setCustomParameters({prompt:'select_account'});
  const cu=A.currentUser;if(!cu)throw new Error('Belum masuk');
  if(gUser())return{linked:true};
  try{const r=await cu.linkWithPopup(prov);return{linked:true,user:r.user}}
  catch(e){
    if(e&&(e.code==='auth/credential-already-in-use'||e.code==='auth/email-already-in-use')&&e.credential){
      if(askSwitch&&!confirm('Akun Google ini sudah punya profil RafChat. Masuk ke akun itu? Profil di perangkat ini akan diganti.'))return{};
      await A.signInWithCredential(e.credential);toast('Masuk ke akun yang sudah ada…');setTimeout(()=>location.reload(),600);return{switched:true};
    }
    const soft=['auth/invalid-argument','auth/argument-error','auth/internal-error','auth/invalid-credential','auth/missing-or-invalid-nonce'];
    if(e&&soft.includes(e.code)){
      if(!askSwitch||confirm('Menautkan Google gagal ('+e.code+'). Masuk langsung dengan Google saja? Kalau akun Google ini belum punya profil, kamu akan diminta membuat profil baru.')){
        await A.signInWithPopup(prov);toast('Masuk dengan Google…');setTimeout(()=>location.reload(),600);return{switched:true};
      }
      return{};
    }
    throw e;
  }
}
function googleSec(){
  const w=h('div','gsec');
  const draw=()=>{
    w.textContent='';const g=gUser();
    if(g){w.append(h('div','tm','Akun Google'),h('div','gok','✓ Terhubung · '+(g.email||g.displayName||'Google')))}
    else w.append(h('div','tm','Hubungkan Google agar akunmu aman dan bisa dibuka di perangkat lain'),gBtn('Hubungkan Google',async()=>{const r=await googleConnect(true);if(r.linked){toast('Google terhubung');draw()}}));
  };
  draw();return w;
}
function onboard(init){
  screen='onboard';app.textContent='';
  init=init||{};
  const f=h('div','form');f.append(logo(),h('h2',null,'Lengkapi profilmu'),h('p',null,'Isi dulu nama dan info singkat sebelum mulai mengobrol.'));
  const g=gUser();
  if(g)f.append(h('div','gok','✓ Google terhubung · '+(g.email||'')));
  else f.append(gBtn('Lanjutkan dengan Google',async()=>{const r=await googleConnect(false);if(r.linked){const u=gUser()||{};toast('Terhubung sebagai '+(u.email||'Google'));onboard({name:String(u.displayName||'').slice(0,25)})}}),h('div','gor','atau isi manual'));
  form(f,init,'Mulai',d=>db.doc('users/'+uid).set(d));
  const w=h('div');w.style.overflow='auto';w.append(f);app.append(w);
}
const TABS=['chats','status','contacts','shop','profile'];
function ensureCss(){if(document.getElementById('swcss'))return;const st=document.createElement('style');st.id='swcss';st.textContent="/* Geser antar tab */\n#body{overflow:hidden;position:relative}\n#pager{display:flex;height:100%;width:100%;transition:transform .38s cubic-bezier(.22,.8,.3,1);will-change:transform;touch-action:pan-y}\n#pager.drag{transition:none}\n.pane{flex:0 0 100%;min-width:0;height:100%;overflow-y:auto;overscroll-behavior:contain}\n.sb,.chips{max-height:80px;transition:max-height .3s ease,opacity .25s ease,margin .3s ease,padding .3s ease}\n.sb.cl,.chips.cl{max-height:0;opacity:0;margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;border-width:0;overflow:hidden;pointer-events:none}\n/* VIP */\n.vipb{align-self:center;background:linear-gradient(135deg,#f9d423,#ff9a00);color:#3a2500;font-weight:700;font-size:13px;padding:5px 14px;border-radius:999px;box-shadow:0 2px 12px rgba(255,154,0,.4)}\n.vipb[hidden],.redeem[hidden]{display:none}\n.redeem{display:flex;flex-direction:column;gap:8px;align-items:stretch;margin-top:6px}\n.redeem .tm{text-align:center}\n.redeem .mini{align-self:center}\n@media (prefers-reduced-motion:reduce){#pager,.sb,.chips{transition:none}}\n\n/* Indikator mengetik */\n.typ{display:flex;align-items:center;gap:8px;padding:2px 16px 6px}\n.typ[hidden]{display:none}\n.typn{font-size:12px;color:var(--tx2)}\n.typb{display:inline-flex;gap:4px;align-items:center;padding:10px 14px;border-radius:18px;background:var(--glass);border:1px solid var(--gb)}\n.typb i{width:7px;height:7px;border-radius:50%;background:var(--tx2);display:block;animation:tdot 1.2s infinite ease-in-out}\n.typb i:nth-child(2){animation-delay:.15s}.typb i:nth-child(3){animation-delay:.3s}\n@keyframes tdot{0%,60%,100%{transform:translateY(0);opacity:.5}30%{transform:translateY(-6px);opacity:1}}\n@media (prefers-reduced-motion:reduce){.typb i{animation:none}}\n\n/* Fitur ala WhatsApp */\n.pinb{margin:0 12px 4px}.pinb[hidden]{display:none}\n.pinr{display:flex;gap:8px;align-items:center;padding:8px 12px;border-radius:14px;background:var(--glass);border:1px solid var(--gb);font-size:13px;cursor:pointer}\n.pinr .pt{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.ttlr{font-size:12px;color:var(--tx2);text-align:center;padding:4px 0}\n.csb{display:flex;gap:8px;align-items:center;margin:0 12px 6px}\n.csb input{flex:1;padding:10px 14px;border-radius:14px;border:1px solid var(--gb);background:var(--glass);color:var(--tx);font-size:15px;outline:0}\n.mnl{display:flex;flex-direction:column;margin:0 12px;border-radius:14px 14px 0 0;background:var(--glass);border:1px solid var(--gb);border-bottom:0;overflow:hidden}.mnl[hidden]{display:none}\n.mnr{display:flex;align-items:center;gap:10px;padding:8px 12px;border:0;background:none;color:var(--tx);font-size:15px;text-align:left;cursor:pointer}\n.mnr .av{width:28px;height:28px;font-size:13px;flex:none}\n.mn{color:#34d399;font-weight:600}.b.me .mn{color:#fff;text-decoration:underline}\n.hl{background:rgba(255,214,0,.4);border-radius:3px;color:inherit}\n.b.mtd{box-shadow:inset 3px 0 0 #34d399}\n.b.flash{outline:2px solid #34d399;outline-offset:2px}\n.dl{font-style:italic;opacity:.75}\n.pn{margin-left:6px;font-size:12px}\n.tm.onl{color:#34d399}\n.priv{display:flex;align-items:center;gap:10px;justify-content:center;font-size:14px;color:var(--tx2);margin:6px 0}\n.poll{min-width:210px}.pq{font-weight:600;margin-bottom:8px}\n.po{position:relative;display:flex;justify-content:space-between;gap:10px;width:100%;margin:4px 0;padding:8px 10px;border-radius:10px;border:1px solid var(--gb);background:rgba(127,127,127,.14);color:inherit;font-size:14px;overflow:hidden;text-align:left;cursor:pointer}\n.po i{position:absolute;left:0;top:0;bottom:0;background:rgba(52,211,153,.35);z-index:0;transition:width .3s}\n.po span{position:relative;z-index:1}.po.on{border-color:#34d399}\n.pt2{font-size:12px;opacity:.7;margin-top:4px}\n.loc{min-width:180px;text-align:center;padding:4px}.loc .lp{font-size:34px}.loc .lt{font-weight:600;margin-bottom:4px}.loc .mini{margin-top:8px}\n.cc{display:flex;align-items:center;gap:10px;min-width:210px}.cc .av{width:38px;height:38px;font-size:16px;flex:none}.cc .cn{flex:1;font-weight:600}\n\n/* Stiker, saluran, kunci */\n.stk{background:none!important;border:0!important;box-shadow:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;padding:2px!important}\n.stk img{width:150px;height:150px;object-fit:contain;display:block}\n.stg2{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;max-height:46vh;overflow-y:auto;padding:4px}\n.stt2{position:relative;aspect-ratio:1;border-radius:14px;background:var(--glass);border:1px solid var(--gb);display:flex;align-items:center;justify-content:center;padding:4px;cursor:pointer}\n.stt2 img{width:100%;height:100%;object-fit:contain}\n.stt2.new{font-size:32px;color:var(--tx2)}\n.stt2 .xx{position:absolute;top:2px;right:2px;width:20px;height:20px;border-radius:50%;background:rgba(0,0,0,.55);color:#fff;border:0;font-size:13px;line-height:1;cursor:pointer}\n.stke{position:fixed;inset:0;z-index:60;background:#0b0f12;color:#fff;display:flex;flex-direction:column;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}\n.stkt{display:flex;justify-content:space-between;align-items:center;padding:12px 16px}\n.stkc{flex:1;display:flex;align-items:center;justify-content:center;min-height:0;padding:0 12px}\n.stkc canvas{width:min(92vw,48vh);height:min(92vw,48vh);touch-action:none;border-radius:20px;background:repeating-conic-gradient(#2a2f33 0 25%,#1d2124 0 50%) 0 0/20px 20px}\n.stkb{padding:10px 14px 14px;display:flex;flex-direction:column;gap:10px}\n.stkr{display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:center}\n.stkr .on{outline:2px solid #34d399}\n.stkr .fld{flex:1;min-width:0}\n.stkp{display:flex;gap:10px;justify-content:center}\n.stkp i{width:28px;height:28px;border-radius:50%;border:2px solid transparent;display:block;cursor:pointer}\n.stkp i.on{border-color:#fff}\n.stks{width:100%}\n.chh{display:flex;align-items:center;justify-content:space-between;padding:10px 18px 4px;margin-top:8px}\n.chh b{font-size:17px}\n.chh2{padding:10px 18px 2px;font-size:13px;color:var(--tx2)}\n.chr{display:flex;align-items:center;gap:12px;padding:10px 16px;margin:2px 8px;border-radius:20px;cursor:pointer}\n.chr .ci{flex:1;min-width:0}.chr .cn{font-weight:600}\n.chr .tm{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.cdot{display:inline-block;width:9px;height:9px;border-radius:50%;background:#34d399;margin-left:8px}\n.chv{position:fixed;inset:0;z-index:30;display:flex;flex-direction:column;background:var(--base);padding-top:env(safe-area-inset-top,0px)}\n.chvh{display:flex;align-items:center;gap:10px;padding:10px 12px}\n.chvh .cn{font-weight:700;font-size:17px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.chvh .tm{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.chvh .mini[hidden]{display:none}\n.chl{flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:8px;padding:8px 12px}\n.chl .b{max-width:92%;align-self:flex-start}\n.chl .b img{max-width:100%;border-radius:12px;display:block;margin-bottom:6px}\n.chc{display:flex;gap:8px;padding:10px 12px calc(10px + env(safe-area-inset-bottom,0px));align-items:center}\n.lk{position:fixed;inset:0;z-index:100;background:#05090d;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px}\n.lkd{display:flex;gap:14px}\n.lkd i{width:14px;height:14px;border-radius:50%;border:2px solid #fff;display:block}\n.lkd i.on{background:#34d399;border-color:#34d399}\n.lkp{display:grid;grid-template-columns:repeat(3,72px);gap:14px;margin-top:14px}\n.lkk{height:72px;border-radius:50%;border:0;background:rgba(255,255,255,.12);color:#fff;font-size:26px;cursor:pointer}\n\n/* Saluran ala chat */\n.chv .ch .mini[hidden],.cp[hidden],.chro[hidden]{display:none}\n.chv .cn{font-weight:700;font-size:17px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.chm{flex:1;overflow-y:auto;overflow-x:hidden;padding:12px;display:flex;flex-direction:column;gap:4px;background:transparent}\n.chm .b{max-width:92%;align-self:flex-start}\n.chm .b img{max-width:100%;border-radius:12px;display:block;margin-bottom:6px}\n.dsep{align-self:center;margin:10px 0 4px;padding:4px 12px;border-radius:12px;background:var(--glass);border:1px solid var(--gb);font-size:12px;color:var(--tx2)}\n.chro{padding:14px 16px calc(14px + env(safe-area-inset-bottom,0px));text-align:center;font-size:13px;color:var(--tx2)}\n.chp{position:fixed;inset:0;z-index:35;background:var(--base);display:flex;flex-direction:column;padding-top:env(safe-area-inset-top,0px)}\n.chps{flex:1;overflow-y:auto;padding:12px 16px 28px;display:flex;flex-direction:column;gap:10px}\n.chacts{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}\n.chiv{min-width:230px}\n.chia{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:8px}\n";document.head.append(st)}
function buildMain(){
  ensureCss();screen='main';app.textContent='';
  const top=h('div','top'),pl=ib('plus','plus');
  pl.onclick=()=>plusMenu(pl);
  const mo=ib('more');mo.onclick=()=>moreMenu(mo);const fsb=ib('fs');fsb.id='fsb';fsb.onclick=toggleFs;const rg=h('div');rg.style.cssText='display:flex;gap:10px';rg.append(fsb,pl);top.append(mo,rg);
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
  tab=k;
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
  body.addEventListener('touchstart',e=>{if(e.touches.length!==1||(e.target.closest&&e.target.closest('.stg'))){on=false;return}const p=e.touches[0];x0=p.clientX;y0=p.clientY;dx=0;lock=0;t0=Date.now();on=true},{passive:true});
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
function updVip(){const v=$('#vipb'),r=$('#rdm'),k=badgeOf(me),on=!!k,mi=$('#myid');if(v){v.hidden=!on;if(on)setVipb(v,k)}if(r)r.hidden=k==='owner';if(mi){mi.hidden=!(me&&me.rid);mi.textContent='ID kamu: '+((me&&me.rid)||'')+' · salin'}}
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
      ri.value='';toast(own?'Akun kamu sekarang Verified ✅':'Selamat! Kamu sekarang member VIP 👑');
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
  f.append(googleSec(),pr,lt,pk,iv,tb,rd);p.append(f);
}
function rowEl(info,line,time,un,go,hold){
  const r=h('div','row'),mid=h('div','mid'),l1=h('div','l1'),l2=h('div','l2');
  l1.append(nameEl(info),h('div','tm'+(un?' un':''),time||''));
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
  if(hd){hd._orig=[...hd.childNodes];hd.textContent='';const bk=h('button','bk');bk.append(ico('back'));bk.onclick=exitSel;hd.append(bk,h('div','nm','1 dipilih'))}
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
  const o=h('div','sheet'),box=h('div','sc'),list=h('div','res'),ids=Array.from(new Set(Object.keys(groups()).concat(myC.map(dmId))));
  ids.forEach(id=>{
    const info=chatInfo(id);
    list.append(rowEl(info,info.about||'','',0,async()=>{
      o.remove();
      const d={chat:id,from:uid,text:m.text||'',ts:Date.now(),fwd:true};
      ['type','url','name','size','dur','lat','lng','cuid','cname'].forEach(k=>{if(m[k]!==undefined)d[k]=m[k]});
      try{await db.collection('msgs').add(d);toast('Pesan diteruskan')}catch(e){toast('Gagal meneruskan: '+(e.code||'error'))}
    }));
  });
  o.onclick=e=>{if(e.target===o)o.remove()};
  box.append(h('h2',null,'Teruskan ke'),list);o.append(box);document.body.append(o);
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
function buildChat(){
  screen='chat:'+openChat;app.textContent='';replyTo=null;sel=null;editing=null;chatQ='';mentSet={};document.querySelectorAll('.ctx,.ctxbg,.ctxg').forEach(e=>e.remove());
  const info=chatInfo(openChat),hd=h('div','ch'),bk=h('button','bk');bk.append(ico('back'));
  bk.onclick=()=>{reads[openChat]=Date.now();saveReads();typStop();openChat=null;render()};
  const nm=h('div');nm.id='chnm';const sub=h('div','tm');sub.id='chsub';setSub(sub,info);nm.append(nameEl(info),sub);
  const hav=avatar(info);hav.style.cursor='pointer';nm.style.cursor='pointer';hav.onclick=nm.onclick=()=>openInfo(openChat);
  hd.append(bk,hav,nm);hd.classList.add('ci-top');
  if(info.other){const cb=ib('phone'),vb=ib('video');cb.onclick=()=>startCall(info.other);vb.onclick=()=>startCall(info.other,true);hd.append(vb,cb)}
  const mb=ib('more');mb.onclick=()=>chatMenu(mb);hd.append(mb);
  const ms=h('div');ms.id='ms';const typ=h('div','typ');typ.id='typ';typ.hidden=true;
  const cp=h('div','cp'),inp=h('input'),sd=h('button');sd.append(ico('send'));inp.placeholder='Ketik pesan';inp.maxLength=1000;inp.autocomplete='off';
  const send=()=>{const text=inp.value.trim();if(!text)return;if(info.other&&blocked.includes(info.other)){toast('Kamu memblokir kontak ini. Buka blokir lewat profilnya.');return}inp.value='';clearTimeout(typOff);typSend(false);inp.focus();
    if(editing){const em=editing;editing=null;const r=$('#rpb');if(r){r.hidden=true;r.textContent=''}if(text!==em.text)db.collection('msgs').doc(em.id).update({text,edited:true}).catch(e=>toast('Gagal mengedit: '+(e.code||'error')));return}
    const ment=Object.keys(mentSet).filter(n=>text.includes('@'+n)).map(n=>mentSet[n]).slice(0,10);mentSet={};const mb2=$('#mnl');if(mb2)mb2.hidden=true;
    sendSnd();db.collection('msgs').add(withReply(Object.assign({chat:openChat,from:uid,text,ts:Date.now()},ment.length?{mentions:ment}:{}))).catch(e=>{inp.value=text;const u=$('#up');if(u){u.hidden=false;u.textContent='Pesan gagal terkirim: '+(e.code||e.message);setTimeout(()=>{u.hidden=true},7000)}})};
  sd.onclick=send;inp.onkeydown=e=>{if(e.key==='Enter')send()};
  inp.oninput=()=>{clearTimeout(typOff);if(inp.value.trim()){typSend(true);typOff=setTimeout(()=>typSend(false),4000)}else typSend(false);mentCheck(inp)};
  const at=h('button','at'),fi=h('input'),up=h('div','up');fi.type='file';fi.accept='image/*,video/*';fi.hidden=true;up.id='up';up.hidden=true;
  at.append(ico('clip'));at.onclick=()=>{if(blockedChat(openChat)){toast('Kamu memblokir kontak ini');return}attachMenu(fi,at)};fi.onchange=()=>{const f=fi.files[0];fi.value='';if(f)mediaPreview(f)};
  const mc=h('button','mc');mc.append(ico('mic'));mc.onclick=e=>{if(blockedChat(openChat)){toast('Kamu memblokir kontak ini');return}startVN(e)};inp.id='msgin';
  const rpb=h('div','rpb');rpb.id='rpb';rpb.hidden=true;
  cp.classList.add('ci-bot');ms.classList.add('ci-mid');const em=h('button','em');em.type='button';em.append(ico('smile'));em.onclick=()=>{if(window.EIOS){inp.blur();if(!EIOS.picker(inp,cp,{stickers:stickerPane}))inp.focus()}};inp.addEventListener('focus',()=>{if(window.EIOS)EIOS.close()});cp.append(at,inp,em,mc,sd,fi);const pinb=h('div','pinb');pinb.id='pinb';pinb.hidden=true;const mnl=h('div','mnl');mnl.id='mnl';mnl.hidden=true;
  app.append(hd,pinb,ms,typ,up,rpb,mnl,cp);fillMsgs(true);paintPin();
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
  if(info.group&&!mine){const s=h('div','sn',(users[m.from]||{}).name||'Pengguna');if(badgeOf(users[m.from]))s.append(vipTag(users[m.from]));s.style.color=(users[m.from]||{}).color||COLORS[0];s.style.cursor='pointer';s.onclick=()=>showProfile(m.from);b.append(s)}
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
function beep(){bell(1318.5,0,.28);bell(1760,.12,.24);bell(1568,.24,.22)}
function showSys(t,b,tag){
  const o={body:b,tag,icon:'icons/icon-192.png',badge:'icons/icon-192.png',renotify:true,vibrate:[300,150,300],requireInteraction:tag==='call'};
  const sw=navigator.serviceWorker?Promise.race([navigator.serviceWorker.ready,new Promise((_,j)=>setTimeout(j,2500))]):Promise.reject();
  sw.then(r=>r.showNotification(t,o)).catch(()=>{try{new Notification(t,o)}catch(e){}});
}
function pop(t,b,tag){
  if(document.visibilityState==='visible'){beep();return}
  missed++;document.title='('+missed+') RafChat';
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
  menu.append(item('image','Foto atau video',()=>fi.click()),item('once','Foto atau video sekali lihat',()=>of.click()),item('file','Dokumen',()=>df.click()),item('poll','Polling',pollCreate),item('loc','Lokasi',sendLoc),item('contact','Kontak',contactPick));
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
let S={emoji:'ios',font:'system',size:'normal',theme:'auto',sound:true,eName:'',fName:'',wall:'gray',glass:true,fs:false,fsAuto:true,lockBack:true,v:2};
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
  root.style.setProperty('--bs',{small:'14px',normal:'15.5px',large:'18px'}[S.size]||'15.5px');
  if(S.theme==='light'||S.theme==='dark')root.setAttribute('data-theme',S.theme);else root.removeAttribute('data-theme');
  const dark=S.theme==='dark'||(S.theme!=='light'&&matchMedia('(prefers-color-scheme: dark)').matches);
  const pal={gray:['#e4e6e9','#16171a'],green:['#dcebe2','#0f1a14'],blue:['#dce6f1','#0f161d']}[S.wall]||['#e4e6e9','#16171a'];
  root.style.setProperty('--wall0',dark?pal[1]:pal[0]);
  root.style.setProperty('--ov',dark?'rgba(0,0,0,.55)':'rgba(255,255,255,.55)');
  const photo=S.wall==='photo'&&!!WALL;
  root.setAttribute('data-wall',S.wall==='abstract'?'abstract':photo?'photo':'solid');
  if(S.glass)root.removeAttribute('data-lite');else root.setAttribute('data-lite','');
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
  const pv0=section('Pratinjau');
  const pr=h('div','sl pvc','Halo, apa kabar? 😀❤️👍🔥');pv0.append(pr);
  const look=section('Tampilan');
  seg(look,'Tema',[['auto','Otomatis'],['light','Terang'],['dark','Gelap']],()=>S.theme,k=>{S.theme=k});
  toggle(look,'Efek kaca (blur)','Lebih indah, tapi lebih berat di HP lama',()=>S.glass,v=>{S.glass=v});
  toggle(look,'Ingat layar penuh','Hanya tombol layar penuh yang menutupnya; ketuk layar sekali untuk memulihkan',()=>S.fsAuto!==false,v=>{S.fsAuto=v});
  toggle(look,'Kunci tombol kembali','Tombol kembali HP tidak menutup aplikasi (saat layar penuh atau terpasang)',()=>S.lockBack!==false,v=>{S.lockBack=v;if(v)armBack()});
  radios(section('Wallpaper'),[['gray','Abu-abu'],['green','Hijau lembut'],['blue','Biru lembut'],['abstract','Abstrak (animasi)']],'wall',
    {k:'photo',label:'Foto dari galeri',accept:'image/*',name:()=>S.wall==='photo'&&WALL?'terpilih':'',load:async f=>{const d=await shrink(f,1080,.7);await fput('wall',d);WALL=d;S.wall='photo'}});
  const txt=section('Teks');
  seg(txt,'Ukuran teks pesan',[['small','Kecil'],['normal','Normal'],['large','Besar']],()=>S.size,k=>{S.size=k});
  radios(section('Font huruf'),[['system','Bawaan perangkat'],['inter','Inter'],['poppins','Poppins'],['nunito','Nunito'],['jakarta','Plus Jakarta Sans'],['lora','Lora']],'font',
    {k:'file',label:'Dari file',name:()=>S.fName,load:f=>loadFont('text',f)});
  radios(section('Font emoji'),[['ios','iOS (Apple)'],['system','Bawaan perangkat'],['noto','Noto Color Emoji']],'emoji',
    {k:'file',label:'Dari file',name:()=>S.eName,load:f=>loadFont('emoji',f)});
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
  const top=document.querySelector('.sheet,.zm,.mp');
  if(top){top.remove();return}
  if(document.getElementById('call'))return;
  if(screen==='settings'){buildMain();return}
  if(openChat){reads[openChat]=Date.now();saveReads();openChat=null;render();return}
  if(screen==='main'&&tab!=='chats'){tab='chats';buildMain();return}
}
window.addEventListener('popstate',()=>{if(!lockOn())return;armBack();backAction()});
if(lockOn())armBack();
/* ===== Profil orang dan info grup ===== */
function openInfo(id){
  if(id==='general'){toast('Grup Umum: semua pengguna ada di sini');return}
  if(id.startsWith('g:'))showGroup(id.slice(2));else showProfile(id.split('|').find(x=>x!==uid));
}
function showProfile(id){
  const u=users[id]||{name:'Pengguna'},o=h('div','sheet'),box=h('div','sc ctr'),av=avatar(u);
  av.classList.add('big');if(safePhoto(u.photo)){av.style.cursor='zoom-in';av.onclick=()=>zoom(u.photo)}
  const h2=h('h2',null,u.name||'Pengguna');if(badgeOf(u))h2.append(vipTag(u));box.append(av,h2);if(badgeOf(u)){const vp=h('div','vipb vb');setVipb(vp,badgeOf(u));vp.style.margin='4px auto';vp.style.width='fit-content';box.append(vp)}box.append(h('div','tm',u.about||''));
  if(id!==uid){const pt=presence(u);if(pt)box.append(h('div','tm'+(pt==='online'?' onl':''),pt))}
  if(id!==uid){
    const row=h('div','sw'),go=f=>{o.remove();tab='chats';openChatId(dmId(id));if(f)f()};
    const m=h('button','mini','Pesan'),p=h('button','mini','Telepon'),v=h('button','mini','Video');
    m.onclick=()=>go();p.onclick=()=>go(()=>startCall(id));v.onclick=()=>go(()=>startCall(id,true));
    const has=myC.includes(id),c=h('button','mini ghost',has?'Hapus kontak':'Tambah kontak');
    c.onclick=async()=>{c.disabled=true;try{await saveContacts(has?myC.filter(x=>x!==id):myC.concat(id));o.remove();showProfile(id)}catch(e){c.textContent='Gagal';c.disabled=false}};
    const bl=blocked.includes(id),bb=h('button','mini ghost',bl?'Buka blokir':'Blokir');
    bb.onclick=()=>{saveBlocked(bl?blocked.filter(x=>x!==id):blocked.concat(id));o.remove();toast(bl?'Blokir dibuka':'Kontak diblokir')};
    row.append(m,p,v);box.append(row,c,bb);
  }else{
    const e=h('button','mini ghost','Edit profil');e.onclick=()=>{o.remove();tab='profile';buildMain()};box.append(e);
  }
  o.onclick=e=>{if(e.target===o)o.remove()};o.append(box);document.body.append(o);
}
function showGroup(gid){
  const g=myG[gid];if(!g){toast('Grup tidak ditemukan');return}
  const o=h('div','sheet'),box=h('div','sc ctr'),admin=g.owner===uid,av=avatar(chatInfo('g:'+gid));
  av.classList.add('big');if(safePhoto(g.photo)){av.style.cursor='zoom-in';av.onclick=()=>zoom(g.photo)}
  box.append(av,h('h2',null,g.name),h('div','tm',(g.members||[]).length+' anggota'));
  if(admin){
    const fi=h('input'),pick=h('button','mini','Ganti foto grup'),nm=h('input','fld'),sv=h('button','mini ghost','Simpan nama');
    fi.type='file';fi.accept='image/*';fi.hidden=true;nm.value=g.name;nm.maxLength=30;
    pick.onclick=()=>fi.click();
    fi.onchange=async()=>{const f=fi.files[0];fi.value='';if(!f)return;pick.textContent='Memuat…';try{const d=await squarePhoto(f,224,.8);await db.doc('groups/'+gid).update({photo:d});myG[gid]=Object.assign({},g,{photo:d});o.remove();showGroup(gid);render()}catch(e){pick.textContent='Gagal: '+(e.code||e.message)}};
    sv.onclick=async()=>{const n=nm.value.trim();if(n.length<2)return;sv.disabled=true;try{await db.doc('groups/'+gid).update({name:n});myG[gid]=Object.assign({},myG[gid],{name:n});o.remove();showGroup(gid);render()}catch(e){sv.textContent='Gagal';sv.disabled=false}};
    box.append(pick,fi,nm,sv);
  }
  const list=h('div','res');list.append(h('div','tm','Admin dan anggota'));
  (g.members||[]).slice().sort((a,b)=>(b===g.owner)-(a===g.owner)).forEach(id=>{
    const u=users[id]||{name:'Pengguna'},r=rowEl(u,id===uid?'Kamu':(u.about||''),'',0,()=>{o.remove();showProfile(id)});
    if(id===g.owner)r.append(h('span','adm','Admin'));list.append(r);
  });
  box.append(list);o.onclick=e=>{if(e.target===o)o.remove()};o.append(box);document.body.append(o);
}
/* ===== Cerita (story) ala Facebook ===== */
let stories=[],sErr='',seenS={},svTimer=null;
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
    const pb=h('div','spb');let fill=null;
    L.forEach((_,k)=>{const sg=h('div','sps'),f=h('div','spf');if(k<i)f.style.width='100%';if(k===i)fill=f;sg.append(f);pb.append(sg)});
    const hd=h('div','svh'),cl=h('button','svx'),who=h('div','svn');
    cl.append(ico('close'));cl.onclick=e=>{e.stopPropagation();closeStories()};
    who.append(h('div',null,mineS?'Cerita kamu':(peer.name||'Pengguna')),h('small',null,tf(s.ts)));hd.append(avatar(peer),who);
    if(mineS){const del=h('button','svx');del.append(ico('trash'));del.onclick=async e=>{e.stopPropagation();try{await db.collection('stories').doc(s.id).delete();stories=stories.filter(x=>x.id!==s.id);show()}catch(x){toast('Gagal menghapus cerita')}};hd.append(del)}
    hd.append(cl);
    const body=h('div','svb');
    const run=ms=>{fill.style.transition='width '+ms+'ms linear';requestAnimationFrame(()=>requestAnimationFrame(()=>{fill.style.width='100%'}));svTimer=setTimeout(next,ms)};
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
  };
  show();
}
async function publishStory(d){const n=Date.now();await db.collection('stories').add(Object.assign({uid,text:'',ts:n,exp:n+864e5},d))}
function storyCreate(){
  const o=h('div','sheet'),box=h('div','sc'),cfg=window.CLOUDINARY||{};
  const cloudOk=!!(cfg.cloudName&&cfg.uploadPreset&&!/ISI_/.test(cfg.cloudName+cfg.uploadPreset));
  const item=(i,t,f)=>{const b=h('button','mi');b.append(ico(i),h('span',null,t));b.onclick=f;return b};
  box.append(h('h2',null,'Buat cerita'),
    item('camera','Foto',()=>{o.remove();pickFile('image/*',f=>captionSheet(f,{title:'Cerita foto',btn:'Bagikan',onSend:async (cap,nf)=>{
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