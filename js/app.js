const $=s=>document.querySelector(s),app=$('#app');
function h(t,c,x){const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}

/* ===== Stacked scroll animation ===== */
const revealObservers = new WeakMap();
const stackRoots = new WeakMap();

(function installRevealStyles(){
  if(document.getElementById('rc-reveal-style')) return;

  const style = document.createElement('style');
  style.id = 'rc-reveal-style';
  style.textContent = `
    .rc-reveal{
      opacity:0;
      transform:translate3d(0,22px,0) scale(.985);
      filter:blur(2px);
      transform-origin:center top;
      transition:
        opacity .42s ease,
        transform .52s cubic-bezier(.2,.75,.25,1),
        filter .42s ease,
        box-shadow .3s ease;
      transition-delay:var(--rc-reveal-delay,0ms);
      will-change:transform,opacity;
    }
    .rc-reveal.rc-revealed{
      opacity:1;
      transform:translate3d(0,0,0) scale(1);
      filter:blur(0);
    }
    .rc-reveal.rc-stack-active{
      transform:
        translate3d(0,calc(var(--rc-stack-y,0px)),0)
        scale(var(--rc-stack-scale,1));
      box-shadow:0 8px 24px rgba(0,0,0,.055);
    }
    @media(max-width:600px){
      .rc-reveal{transform:translate3d(0,17px,0) scale(.99);transition-duration:.44s;}
      .rc-reveal.rc-stack-active{
        transform:
          translate3d(0,calc(var(--rc-stack-y,0px)),0)
          scale(var(--rc-stack-scale,1));
      }
    }
    @media(prefers-reduced-motion:reduce){
      .rc-reveal,.rc-reveal.rc-revealed,.rc-reveal.rc-stack-active{
        opacity:1;transform:none;filter:none;transition:none;box-shadow:none;
      }
    }
  `;
  document.head.append(style);
})();

function updateStack(root){
  if(!root || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const items = root.querySelectorAll('.rc-reveal.rc-revealed');
  const bounds = root.getBoundingClientRect();
  const topEdge = bounds.top + 18;

  items.forEach(el=>{
    const rect = el.getBoundingClientRect();
    const distance = topEdge + 105 - rect.top;
    const progress = Math.max(0,Math.min(1,distance / 150));

    if(progress > 0 && rect.bottom > bounds.top){
      el.classList.add('rc-stack-active');
      el.style.setProperty('--rc-stack-y',(-progress * 7).toFixed(2)+'px');
      el.style.setProperty('--rc-stack-scale',(1-progress*.025).toFixed(4));
    }else{
      el.classList.remove('rc-stack-active');
      el.style.removeProperty('--rc-stack-y');
      el.style.removeProperty('--rc-stack-scale');
    }
  });
}

function revealOnScroll(root,selector){
  if(!root) return;

  const items = root.querySelectorAll(selector+':not([data-rc-reveal])');
  if(!items.length){
    updateStack(root);
    return;
  }

  if(!('IntersectionObserver' in window) ||
     matchMedia('(prefers-reduced-motion: reduce)').matches){
    items.forEach(el=>{
      el.dataset.rcReveal='1';
      el.classList.add('rc-reveal','rc-revealed');
    });
    return;
  }

  let observer = revealObservers.get(root);
  if(!observer){
    observer = new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add('rc-revealed');
          observer.unobserve(entry.target);
        }
      });
      updateStack(root);
    },{root,threshold:.04,rootMargin:'0px 0px -12px 0px'});
    revealObservers.set(root,observer);

    if(!stackRoots.has(root)){
      let scheduled = false;
      const onScroll = ()=>{
        if(scheduled) return;
        scheduled = true;
        requestAnimationFrame(()=>{
          scheduled = false;
          updateStack(root);
        });
      };
      root.addEventListener('scroll',onScroll,{passive:true});
      window.addEventListener('resize',onScroll,{passive:true});
      stackRoots.set(root,onScroll);
    }
  }

  items.forEach((el,index)=>{
    el.dataset.rcReveal='1';
    el.classList.add('rc-reveal');
    el.style.setProperty('--rc-reveal-delay',Math.min(index*24,144)+'ms');
    observer.observe(el);
  });

  requestAnimationFrame(()=>updateStack(root));
}

const COLORS=['#00a884','#1f7aec','#8e44ad','#e67e22','#d63031','#16a085','#e84393','#636e72'];
let db,uid,me=null,users={},msgs=[],ready=false,screen='',tab='chats',filter='all',q='',openChat=null,reads={},tm;
try{reads=JSON.parse(localStorage.getItem('rc_reads')||'{}')}catch(e){}
function saveReads(){try{localStorage.setItem('rc_reads',JSON.stringify(reads))}catch(e){}}
const P={chat:'<path d="M20.5 11.5a8.5 8.5 0 0 1-12.3 7.6L3.5 20.5l1.4-4.4A8.5 8.5 0 1 1 20.5 11.5Z"/>',users:'<circle cx="9" cy="8" r="3.2"/><path d="M3 19.5c.6-3.2 3-5 6-5s5.4 1.8 6 5"/><circle cx="17" cy="9" r="2.4"/><path d="M17 14.2c2.2.2 3.6 1.7 4 4"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4.5 20c.8-4 3.8-6 7.5-6s6.7 2 7.5 6"/>',plus:'<path d="M12 5v14M5 12h14"/>',more:'<circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/>',back:'<path d="M15 5l-7 7 7 7"/>',phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/>',mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',play:'<path d="M8 5v14l11-7Z"/>',pause:'<path d="M8 5v14M16 5v14"/>',fs:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',exitfs:'<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8"/>',userplus:'<circle cx="9" cy="8" r="3.5"/><path d="M3 19c.7-3.3 3-5 6-5s5.3 1.7 6 5M18 8v6M15 11h6"/>',clip:'<path d="M21 11.5l-8.6 8.6a5.5 5.5 0 0 1-7.8-7.8l9-9a3.7 3.7 0 0 1 5.2 5.2l-9 9a1.8 1.8 0 0 1-2.6-2.6l8.4-8.4"/>',send:'<path d="M21 3 3 10.5l7 2.5 2.5 7L21 3ZM10 13 21 3"/>'};
function ico(k){const s=h('span','i');s.innerHTML='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+P[k]+'</svg>';return s}
function ib(k,c){const b=h('button','ic'+(c?' '+c:''));b.append(ico(k));return b}
function logo(){const d=h('div','logo');d.innerHTML='<svg viewBox="0 0 96 96" width="92" height="92"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5cf2a0"/><stop offset="1" stop-color="#0ea5a0"/></linearGradient></defs><path d="M48 8C72 8 88 26 88 46S72 84 48 84c-5 0-9-.8-13-2.2L14 88l6-18C13 63 8 55 8 46 8 26 24 8 48 8Z" fill="url(#lg)"/><g fill="#fff"><circle cx="32" cy="46" r="5"><animate attributeName="r" values="5;7;5" dur="1.6s" repeatCount="indefinite"/></circle><circle cx="48" cy="46" r="5"><animate attributeName="r" values="5;7;5" dur="1.6s" begin=".25s" repeatCount="indefinite"/></circle><circle cx="64" cy="46" r="5"><animate attributeName="r" values="5;7;5" dur="1.6s" begin=".5s" repeatCount="indefinite"/></circle></g></svg>';return d}
if(matchMedia('(prefers-reduced-motion:reduce)').matches)document.querySelectorAll('#bgx animate').forEach(a=>a.remove());
function say(t){app.textContent='';app.append(h('div','empty',t))}
function tf(ts){const d=new Date(ts),n=new Date();return d.toDateString()===n.toDateString()?d.toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'}).replace(':','.'):d.toLocaleDateString('id-ID',{day:'numeric',month:'short'})}
function safePhoto(p){return typeof p==='string'&&p.length<80000&&/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(p)}
function avatar(u){const a=h('div','av');a.style.background=u.color||COLORS[0];if(safePhoto(u.photo)){a.classList.add('ph');const i=h('img');i.src=u.photo;i.alt='';a.append(i)}else a.textContent=(u.name||'?')[0].toUpperCase();return a}
function squarePhoto(file,size,q){return new Promise((ok,no)=>{const im=new Image(),u=URL.createObjectURL(file);im.onload=()=>{const m=Math.min(im.width,im.height),c=document.createElement('canvas');c.width=c.height=size;c.getContext('2d').drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,size,size);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',q))};im.onerror=()=>no(new Error('Foto tidak bisa dibaca'));im.src=u})}
function chatInfo(id){if(id==='general')return{id,name:'Grup Umum',color:'#128c7e',group:true,about:'Semua pengguna ada di sini'};if(id.startsWith('g:')){const g=myG[id.slice(2)]||{};return{id,name:g.name||'Grup',color:g.color||COLORS[0],group:true,about:g.members?g.members.length+' anggota':''}}const o=id.split('|').find(x=>x!==uid);const u=users[o]||{name:'Pengguna',color:COLORS[7]};return{...u,id,other:o}}
function dmId(o){return [uid,o].sort().join('|')}
function unreadOf(list,id){return list.filter(m=>m.from!==uid&&m.ts>(reads[id]||0)).length}
function mine(c){return c==='general'||(c.startsWith('g:')?!!myG[c.slice(2)]:c.split('|').includes(uid))}
function groups(){const map={general:[]};Object.keys(myG).forEach(k=>{map['g:'+k]=[]});msgs.forEach(m=>{if(mine(m.chat))(map[m.chat]=map[m.chat]||[]).push(m)});return map}

let myC=[];
function saveContacts(list){return db.doc('contacts/'+uid).set({list:Array.from(new Set(list))})}
function init(){
  tm=setTimeout(()=>{if(!ready)say('Koneksi lambat atau diblokir. Ganti jaringan (Wi-Fi atau data seluler), lalu muat ulang halaman.')},20000);
  Promise.all([claude.use('user'),claude.use('db')]).then(async([u,d])=>{
    if(!u||!d){say('Masuk ke akun Claude untuk memakai RafChat.');return}
    db=d;uid=await u.id();listenCalls();listenGroups();
    db.doc('contacts/'+uid).onSnapshot(c=>{myC=(c.exists&&c.data().list)||[];if(ready&&screen==='main'&&tab==='contacts')fillBody()},()=>{});
    db.collection('users').onSnapshot(s=>{users={};s.docs.forEach(x=>{const v=x.data();if(v&&v.uid)users[v.uid]=v});me=users[uid]||null;ready=true;clearTimeout(tm);render()},e=>say('Gagal membaca data: '+((e&&(e.code||e.message))||e)));
    db.collection('msgs').orderBy('ts','desc').limit(400).onSnapshot(s=>{msgs=s.docs.map(x=>x.data());checkNew();if(ready)render()},()=>{});
  }).catch(e=>say('Gagal terhubung: '+((e&&(e.code||e.message))||e)));
}
function render(){
  if(!ready)return;
  if(!me){if(screen!=='onboard')onboard();return}
  if(screen==='settings')return;
  if(openChat){if(screen!=='chat:'+openChat)buildChat();else fillMsgs();return}
  if(screen!=='main')buildMain();
  if(tab!=='profile')fillBody();else updBadge();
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
function onboard(){
  screen='onboard';app.textContent='';
  const f=h('div','form');f.append(logo(),h('h2',null,'Lengkapi profilmu'),h('p',null,'Isi dulu nama dan info singkat sebelum mulai mengobrol.'));
  form(f,{},'Mulai',d=>db.doc('users/'+uid).set(d));
  const w=h('div');w.style.overflow='auto';w.append(f);app.append(w);
}
function buildMain(){
  screen='main';app.textContent='';
  const top=h('div','top'),pl=ib('plus','plus');
  pl.onclick=plusMenu;
  const mo=ib('more');mo.onclick=moreMenu;const fsb=ib('fs');fsb.id='fsb';fsb.onclick=toggleFs;const rg=h('div');rg.style.cssText='display:flex;gap:10px';rg.append(fsb,pl);top.append(mo,rg);
  const t=h('h1');t.id='ttl';
  const sb=h('input','sb');sb.id='sb';sb.placeholder='Cari obrolan';sb.value=q;sb.oninput=()=>{q=sb.value.toLowerCase();fillBody()};
  const chips=h('div','chips');chips.id='chips';
  [['all','Semua'],['unread','Belum dibaca'],['group','Grup']].forEach(([k,l])=>{const c=h('button','chip'+(filter===k?' on':''),l);c.onclick=()=>{filter=k;[...chips.children].forEach(x=>x.classList.toggle('on',x===c));fillBody()};chips.append(c)});
  const body=h('div');body.id='body';
  const nav=h('div','nav');
  [['chats','chat','Obrolan'],['contacts','users','Kontak'],['profile','user','Profil']].forEach(([k,i,l])=>{const b=h('button','nv'+(tab===k?' on':''));b.dataset.k=k;b.append(ico(i),document.createTextNode(l));b.onclick=()=>{tab=k;if(k!=='chats'){q='';sb.value=''}document.querySelectorAll('.nv').forEach(x=>x.classList.toggle('on',x===b));fillBody()};nav.append(b)});
  app.append(top,t,sb,chips,body,nav);fillBody();
}
function updBadge(){
  document.querySelectorAll('.nv .bd').forEach(x=>x.remove());
  const m=groups();let n=0;Object.keys(m).forEach(k=>n+=unreadOf(m[k],k));
  if(n){const b=document.querySelector('.nv[data-k="chats"]');if(b)b.append(h('span','bd',n>99?'99+':n))}
}
function fillBody(){
  const b=$('#body');if(!b)return;b.textContent='';
  $('#sb').style.display=$('#chips').style.display=tab==='chats'?'':'none';
  $('#ttl').textContent=tab==='chats'?me.name:tab==='contacts'?'Kontak':'Profil';
  if(tab==='chats')listChats(b);else if(tab==='contacts')listContacts(b);else{const f=h('div','form');form(f,me,'Simpan',d=>db.doc('users/'+uid).set(d).then(()=>{$('#ttl').textContent=d.name}));const tb=h('button','mini ghost','Tes notifikasi');tb.style.alignSelf='center';
    tb.onclick=async()=>{if(!('Notification' in window)){tb.textContent='Browser ini tidak mendukung';return}let p=Notification.permission;if(p==='default')p=await Notification.requestPermission();if(p!=='granted'){tb.textContent='Izin notifikasi ditolak';return}showSys('RafChat','Notifikasi berhasil ✓','test');tb.textContent='Terkirim, cek bilah notifikasi'};
    f.append(tb);b.append(f)}
  updBadge();
  revealOnScroll(b,'.row,.form,.empty,.nb');
}
function rowEl(info,line,time,un,go){
  const r=h('div','row'),mid=h('div','mid'),l1=h('div','l1'),l2=h('div','l2');
  l1.append(h('div','nm',info.name),h('div','tm'+(un?' un':''),time||''));
  l2.append(h('div','pv',line));if(un)l2.append(h('span','bd',un>99?'99+':un));
  mid.append(l1,l2);r.append(avatar(info),mid);r.onclick=go;return r;
}
function open(id){openChat=id;reads[id]=Date.now();saveReads();render()}
function listChats(b){notifBanner(b);if(gErr){const r=h('div','nb');r.append(h('span',null,'Grup tidak aktif: '+gErr));b.append(r)}
  const m=groups();
  let rows=Object.keys(m).map(id=>({id,l:m[id][0],un:unreadOf(m[id],id),info:chatInfo(id)}));
  rows=rows.filter(r=>(!q||r.info.name.toLowerCase().includes(q))&&(filter==='all'||(filter==='unread'&&r.un)||(filter==='group'&&r.info.group)));
  rows.sort((a,c)=>(c.l?c.l.ts:0)-(a.l?a.l.ts:0));
  if(!rows.length){b.append(h('div','empty','Tidak ada obrolan.'));return}
  rows.forEach(r=>{
    let line=r.info.about||'';
    if(r.l){const mine=r.l.from===uid;line=(mine?'✓✓ ':(r.info.group?((users[r.l.from]||{}).name||'Pengguna')+': ':''))+pv(r.l)}
    b.append(rowEl(r.info,line,r.l?tf(r.l.ts):'',r.un,()=>open(r.id)));
  });
}
function listContacts(b){
  const list=myC.map(id=>users[id]).filter(Boolean).sort((a,c)=>a.name.localeCompare(c.name));
  if(!list.length){b.append(h('div','empty','Belum ada kontak. Tap + di kanan atas untuk menambah lewat nama.'));return}
  list.forEach(u=>{
    const r=rowEl(u,u.about||'','',0,()=>{tab='chats';open(dmId(u.uid))}),x=h('button','mini ghost','Hapus');
    x.onclick=e=>{e.stopPropagation();saveContacts(myC.filter(i=>i!==u.uid))};r.append(x);b.append(r);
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
  screen='chat:'+openChat;app.textContent='';replyTo=null;
  const info=chatInfo(openChat),hd=h('div','ch'),bk=h('button','bk');bk.append(ico('back'));
  bk.onclick=()=>{reads[openChat]=Date.now();saveReads();openChat=null;render()};
  const nm=h('div');nm.append(h('div','nm',info.name),h('div','tm',info.about||''));
  hd.append(bk,avatar(info),nm);
  if(info.other){const cb=ib('phone');cb.style.marginLeft='auto';cb.onclick=()=>startCall(info.other);hd.append(cb)}
  const ms=h('div');ms.id='ms';
  const cp=h('div','cp'),inp=h('input'),sd=h('button');sd.append(ico('send'));inp.placeholder='Ketik pesan';inp.maxLength=1000;inp.autocomplete='off';
  const send=()=>{const text=inp.value.trim();if(!text)return;inp.value='';inp.focus();db.collection('msgs').add(withReply({chat:openChat,from:uid,text,ts:Date.now()})).catch(e=>{inp.value=text;const u=$('#up');if(u){u.hidden=false;u.textContent='Pesan gagal terkirim: '+(e.code||e.message);setTimeout(()=>{u.hidden=true},7000)}})};
  sd.onclick=send;inp.onkeydown=e=>{if(e.key==='Enter')send()};
  const at=h('button','at'),fi=h('input'),up=h('div','up');fi.type='file';fi.accept='image/*,video/*';fi.hidden=true;up.id='up';up.hidden=true;
  at.append(ico('clip'));at.onclick=()=>fi.click();fi.onchange=()=>{if(fi.files[0])sendMedia(fi.files[0]);fi.value=''};
  const mc=h('button','mc');mc.append(ico('mic'));mc.onclick=startVN;inp.id='msgin';
  const rpb=h('div','rpb');rpb.id='rpb';rpb.hidden=true;
  cp.append(at,inp,mc,sd,fi);app.append(hd,ms,up,rpb,cp);fillMsgs(true);
}
function pv(m){return m.type==='image'?'📷 Foto':m.type==='video'?'🎥 Video':m.type==='audio'?'🎤 Pesan suara':m.text}
function safeUrl(u){return typeof u==='string'&&(/^https:\/\/res\.cloudinary\.com\//.test(u)||/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(u))}
function zoom(u){const o=h('div','zm'),i=h('img');i.src=u;o.append(i);o.onclick=()=>o.remove();document.body.append(o)}
function bubble(m,info){
  const mine=m.from===uid,b=h('div','b'+(mine?' me':'')+(m.type?' md':''));
  if(info.group&&!mine){const s=h('div','sn',(users[m.from]||{}).name||'Pengguna');s.style.color=(users[m.from]||{}).color||COLORS[0];b.append(s)}
  if(m.reply