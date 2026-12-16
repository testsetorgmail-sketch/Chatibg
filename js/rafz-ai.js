/* Rafz AI v2: latar mengikuti wallpaper, logo baru, liquid glass, upload foto/video/dokumen, kamera */
(function(){
var C=window.RAFZ_AI||{},EN=window.LANG==='en',UID=0;
var SEALP='M12.0 0.6L12.4 0.7L12.7 0.9L13.1 1.3L13.3 1.8L13.6 2.0L14.0 2.2L14.3 2.2L14.7 2.0L15.1 1.7L15.6 1.5L16.0 1.4L16.4 1.5L16.7 1.7L16.9 2.0L17.1 2.5L17.2 3.1L17.3 3.4L17.6 3.7L17.9 3.8L18.3 3.8L18.8 3.7L19.3 3.6L19.7 3.7L20.1 3.9L20.3 4.3L20.4 4.7L20.3 5.2L20.2 5.7L20.2 6.1L20.3 6.4L20.6 6.7L20.9 6.8L21.5 6.9L22.0 7.1L22.3 7.3L22.5 7.6L22.6 8.0L22.5 8.4L22.3 8.9L22.0 9.3L21.8 9.7L21.8 10.0L22.0 10.4L22.2 10.7L22.7 10.9L23.1 11.3L23.3 11.6L23.4 12.0L23.3 12.4L23.1 12.7L22.7 13.1L22.2 13.3L22.0 13.6L21.8 14.0L21.8 14.3L22.0 14.7L22.3 15.1L22.5 15.6L22.6 16.0L22.5 16.4L22.3 16.7L22.0 16.9L21.5 17.1L20.9 17.2L20.6 17.3L20.3 17.6L20.2 17.9L20.2 18.3L20.3 18.8L20.4 19.3L20.3 19.7L20.1 20.1L19.7 20.3L19.3 20.4L18.8 20.3L18.3 20.2L17.9 20.2L17.6 20.3L17.3 20.6L17.2 20.9L17.1 21.5L16.9 22.0L16.7 22.3L16.4 22.5L16.0 22.6L15.6 22.5L15.1 22.3L14.7 22.0L14.3 21.8L14.0 21.8L13.6 22.0L13.3 22.2L13.1 22.7L12.7 23.1L12.4 23.3L12.0 23.4L11.6 23.3L11.3 23.1L10.9 22.7L10.7 22.2L10.4 22.0L10.0 21.8L9.7 21.8L9.3 22.0L8.9 22.3L8.4 22.5L8.0 22.6L7.6 22.5L7.3 22.3L7.1 22.0L6.9 21.5L6.8 20.9L6.7 20.6L6.4 20.3L6.1 20.2L5.7 20.2L5.2 20.3L4.7 20.4L4.3 20.3L3.9 20.1L3.7 19.7L3.6 19.3L3.7 18.8L3.8 18.3L3.8 17.9L3.7 17.6L3.4 17.3L3.1 17.2L2.5 17.1L2.0 16.9L1.7 16.7L1.5 16.4L1.4 16.0L1.5 15.6L1.7 15.1L2.0 14.7L2.2 14.3L2.2 14.0L2.0 13.6L1.8 13.3L1.3 13.1L0.9 12.7L0.7 12.4L0.6 12.0L0.7 11.6L0.9 11.3L1.3 10.9L1.8 10.7L2.0 10.4L2.2 10.0L2.2 9.7L2.0 9.3L1.7 8.9L1.5 8.4L1.4 8.0L1.5 7.6L1.7 7.3L2.0 7.1L2.5 6.9L3.1 6.8L3.4 6.7L3.7 6.4L3.8 6.1L3.8 5.7L3.7 5.2L3.6 4.7L3.7 4.3L3.9 3.9L4.3 3.7L4.7 3.6L5.2 3.7L5.7 3.8L6.1 3.8L6.4 3.7L6.7 3.4L6.8 3.1L6.9 2.5L7.1 2.0L7.3 1.7L7.6 1.5L8.0 1.4L8.4 1.5L8.9 1.7L9.3 2.0L9.7 2.2L10.0 2.2L10.4 2.0L10.7 1.8L10.9 1.3L11.3 0.9L11.6 0.7Z';
var TX=EN?{title:'Rafz AI',sub:'AI assistant',ph:'Ask Rafz AI…',hi:'Hi! I\'m Rafz AI. What would you like to ask?',clr:'Clear chat',nokey:'Rafz AI isn\'t set up yet. Put your API key in js/ai-config.js.',err:'Sorry, something went wrong: ',net:'Network problem, try again.',photo:'Photo',video:'Video',doc:'Document',cam:'Camera',max:'Maximum 4 attachments',big:'File is too large (max 25 MB)',camErr:'Camera can\'t be opened. Allow camera access in your browser.',mPhoto:'Photo',mVideo:'Video',ana:'Please analyze these attachments.',vid:function(n,d,k){return '\n\n[Video "'+n+'", about '+d+' s. '+k+' sample frames attached; audio can\'t be analyzed.]'},dn:function(n){return '\n\n[Document "'+n+'" attached but its content can\'t be read in the browser. Ask the user to paste the text.]'},dt:function(n){return '\n\n[Document "'+n+'"]\n'},cut:'\n…(truncated)',bad:function(n){return '\n[Image "'+n+'" could not be read]'}}
:{title:'Rafz AI',sub:'Asisten AI',ph:'Tanya Rafz AI…',hi:'Halo! Aku Rafz AI. Mau tanya apa?',clr:'Hapus obrolan',nokey:'Rafz AI belum diatur. Isi API key di js/ai-config.js.',err:'Maaf, terjadi masalah: ',net:'Jaringan bermasalah, coba lagi.',photo:'Foto',video:'Video',doc:'Dokumen',cam:'Kamera',max:'Maksimal 4 lampiran',big:'File terlalu besar (maks 25 MB)',camErr:'Kamera tidak bisa dibuka. Izinkan akses kamera di browser.',mPhoto:'Foto',mVideo:'Video',ana:'Tolong analisis lampiran ini.',vid:function(n,d,k){return '\n\n[Video "'+n+'", durasi sekitar '+d+' detik. Terlampir '+k+' cuplikan frame; audio tidak bisa dianalisis.]'},dn:function(n){return '\n\n[Dokumen "'+n+'" dilampirkan, tetapi isinya tidak bisa dibaca di browser. Minta pengguna menempelkan teksnya.]'},dt:function(n){return '\n\n[Dokumen "'+n+'"]\n'},cut:'\n…(dipotong)',bad:function(n){return '\n[Gambar "'+n+'" tidak bisa dibaca]'}};

/* ===== ikon ===== */
var P={plus:'<path d="M12 5v14M5 12h14"/>',cam:'<path d="M4 8h3l1.6-2.4h6.8L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.6"/>',img:'<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="1.8"/><path d="M21 16l-5-5-8 9"/>',vid:'<rect x="3" y="6" width="13" height="12" rx="3"/><path d="M16 10.5l5-3v9l-5-3z"/>',doc:'<path d="M7 3h7l5 5v12a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-12M9 7V4h6v3"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',flip:'<path d="M20 11a8 8 0 0 0-14-4M4 13a8 8 0 0 0 14 4"/><path d="M6 3v4h4M18 21v-4h-4"/>',send:'<path d="M22 2 11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/>'};
function ico(n){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+P[n]+'</svg>'}

/* ===== logo baru: orb aurora kaca dengan kilau bintang ===== */
function logo(){
 var i='rzl'+(++UID);
 return '<svg viewBox="0 0 64 64" aria-hidden="true"><defs>'
 +'<linearGradient id="'+i+'a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#43f5a6"/><stop offset=".5" stop-color="#16c6e0"/><stop offset="1" stop-color="#6d5cff"/></linearGradient>'
 +'<radialGradient id="'+i+'b" cx=".3" cy=".2" r=".95"><stop offset="0" stop-color="#fff" stop-opacity=".6"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></radialGradient>'
 +'<linearGradient id="'+i+'r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".5" stop-color="#fff" stop-opacity=".06"/><stop offset="1" stop-color="#fff" stop-opacity=".55"/></linearGradient>'
 +'<filter id="'+i+'f" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="7"/></filter>'
 +'<filter id="'+i+'g" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="2.4"/></filter>'
 +'<clipPath id="'+i+'c"><circle cx="32" cy="32" r="30"/></clipPath></defs>'
 +'<circle cx="32" cy="32" r="30" fill="url(#'+i+'a)"/>'
 +'<g clip-path="url(#'+i+'c)"><g filter="url(#'+i+'f)">'
 +'<circle cx="20" cy="46" r="14" fill="#ff6ad5" opacity=".85"><animate attributeName="cx" values="20;44;20" dur="7s" repeatCount="indefinite"/><animate attributeName="cy" values="46;22;46" dur="7s" repeatCount="indefinite"/></circle>'
 +'<circle cx="46" cy="16" r="13" fill="#ffd36a" opacity=".7"><animate attributeName="cx" values="46;18;46" dur="9s" repeatCount="indefinite"/><animate attributeName="cy" values="16;42;16" dur="9s" repeatCount="indefinite"/></circle>'
 +'</g><circle cx="32" cy="32" r="30" fill="url(#'+i+'b)"/></g>'
 +'<path d="M32 14Q34 30 50 32Q34 34 32 50Q30 34 14 32Q30 30 32 14Z" fill="#fff" filter="url(#'+i+'g)" opacity=".85"/>'
 +'<path d="M32 14Q34 30 50 32Q34 34 32 50Q30 34 14 32Q30 30 32 14Z" fill="#fff"/>'
 +'<path d="M47 10Q48 17 54 18Q48 19 47 26Q46 19 40 18Q46 17 47 10Z" fill="#fff" opacity=".95"/>'
 +'<circle cx="32" cy="32" r="29.4" fill="none" stroke="url(#'+i+'r)" stroke-width="1.3"/></svg>';
}
/* ===== centang verified biru mengkilap ===== */
function seal(sz){
 var i='rzs'+(++UID);
 return '<span class="rz-vf" style="width:'+sz+'px;height:'+sz+'px"><svg viewBox="0 0 24 24" width="'+sz+'" height="'+sz+'" aria-hidden="true"><defs><path id="'+i+'p" d="'+SEALP+'"/>'
 +'<linearGradient id="'+i+'a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8fd8ff"/><stop offset=".5" stop-color="#1d8bff"/><stop offset="1" stop-color="#0a4fe0"/></linearGradient>'
 +'<linearGradient id="'+i+'h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></linearGradient>'
 +'<linearGradient id="'+i+'s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".98"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>'
 +'<clipPath id="'+i+'c"><use href="#'+i+'p"/></clipPath></defs>'
 +'<use href="#'+i+'p" fill="url(#'+i+'a)"/>'
 +'<g clip-path="url(#'+i+'c)"><ellipse cx="12" cy="5.5" rx="9.5" ry="6.5" fill="url(#'+i+'h)" opacity=".75"/>'
 +'<g transform="rotate(-28 12 12)"><g><animateTransform attributeName="transform" type="translate" values="0 -24;0 30;0 30" keyTimes="0;.5;1" dur="3s" repeatCount="indefinite"/><rect x="-8" y="-3" width="40" height="6" fill="url(#'+i+'s)"/></g></g></g>'
 +'<use href="#'+i+'p" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width=".45"/>'
 +'<path d="M5.6 12.7L10 17.1L18.4 8.2" fill="none" stroke="#0a3fb0" stroke-opacity=".35" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>'
 +'<path d="M5.6 12.1L10 16.5L18.4 7.6" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';
}

/* ===== gaya ===== */
var css=document.createElement('style');
css.textContent=[
'#rzfab{position:fixed;right:18px;bottom:calc(104px + env(safe-area-inset-bottom,0px));width:62px;height:62px;border-radius:50%;border:0;padding:5px;z-index:40;cursor:pointer;display:grid;place-items:center;color:#fff;background:linear-gradient(145deg,rgba(255,255,255,.38),rgba(255,255,255,.08));-webkit-backdrop-filter:blur(14px) saturate(1.8);backdrop-filter:blur(14px) saturate(1.8);box-shadow:0 10px 28px rgba(40,150,255,.5),inset 0 1px 1px rgba(255,255,255,.85),inset 0 -1px 1px rgba(255,255,255,.25),inset 0 0 0 1px rgba(255,255,255,.4);animation:rzIn .6s cubic-bezier(.34,1.56,.64,1) both,rzBounce 2.4s ease-in-out 1s infinite;-webkit-tap-highlight-color:transparent;touch-action:manipulation}',
'#rzfab::before{content:"";position:absolute;inset:-2px;border-radius:50%;border:2px solid rgba(90,220,255,.7);animation:rzPulse 2.4s ease-out 1s infinite;pointer-events:none}',
'#rzfab svg{width:100%;height:100%;display:block;filter:drop-shadow(0 2px 5px rgba(0,0,0,.25))}',
'#rzfab.press{animation:rzPress .45s cubic-bezier(.34,1.56,.64,1) both}',
'@keyframes rzIn{from{opacity:0;transform:scale(.2) translateY(40px)}to{opacity:1;transform:none}}',
'@keyframes rzBounce{0%,100%{transform:translateY(0) scale(1,1)}12%{transform:translateY(0) scale(1.1,.88)}38%{transform:translateY(-16px) scale(.94,1.08)}55%{transform:translateY(0) scale(1.06,.94)}68%{transform:translateY(-5px) scale(1)}80%{transform:translateY(0) scale(1)}}',
'@keyframes rzPulse{0%{opacity:.8;transform:scale(1)}100%{opacity:0;transform:scale(1.7)}}',
'@keyframes rzPress{0%{transform:scale(1)}30%{transform:scale(.8)}65%{transform:scale(1.18)}100%{transform:scale(1)}}',
'@keyframes rzRb{from{background-position:0 0}to{background-position:200% 0}}',
'@keyframes rzMsg{from{opacity:0;transform:translateY(12px) scale(.92)}to{opacity:1;transform:none}}',
'@keyframes rzPanel{from{opacity:0;transform:scale(.2);border-radius:50%}to{opacity:1;transform:none}}',
'@keyframes rzPanelOut{to{opacity:0;transform:scale(.3)}}',
'@keyframes rzPop{from{opacity:0;transform:translateY(10px) scale(.92)}to{opacity:1;transform:none}}',
'@keyframes rzRec{0%,100%{opacity:1}50%{opacity:.3}}',
/* panel */
'#rzp{--gl:rgba(255,255,255,.17);--gl2:rgba(255,255,255,.04);--bd:rgba(255,255,255,.32);--tx:#fff;--tx2:rgba(255,255,255,.72);--hi:rgba(255,255,255,.7);position:fixed;inset:0;z-index:250;display:flex;flex-direction:column;color:var(--tx);overflow:hidden;animation:rzPanel .45s cubic-bezier(.34,1.3,.5,1) both;transform-origin:calc(100% - 48px) calc(100% - 134px)}',
'#rzp[data-dk="0"]{--gl:rgba(255,255,255,.55);--gl2:rgba(255,255,255,.2);--bd:rgba(255,255,255,.85);--tx:#10201a;--tx2:rgba(16,32,26,.62);--hi:rgba(255,255,255,.95)}',
'#rzp.out{animation:rzPanelOut .25s ease-in both}',
'#rzp .rz-bg{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden}',
'#rzp .rz-bg svg{display:block;width:100%;height:100%}',
'#rzp .rz-bg .rz-ov{position:absolute;inset:0}',
'#rzp>*:not(.rz-bg){position:relative;z-index:1}',
/* kaca cair */
'#rzp .rz-g{position:relative;background:linear-gradient(135deg,var(--gl),var(--gl2));-webkit-backdrop-filter:blur(26px) saturate(1.9) brightness(1.06);backdrop-filter:blur(26px) saturate(1.9) brightness(1.06);border:1px solid var(--bd);box-shadow:inset 0 1.5px 1px var(--hi),inset 0 -1px 1px rgba(255,255,255,.14),inset 0 0 20px rgba(255,255,255,.07),0 10px 32px rgba(0,0,0,.22)}',
'#rzp .rz-g::before{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:linear-gradient(175deg,rgba(255,255,255,.4),rgba(255,255,255,0) 40%,rgba(255,255,255,0) 70%,rgba(255,255,255,.14));opacity:.55}',
/* header */
'#rzp .rz-hd{display:flex;align-items:center;gap:10px;margin:calc(10px + env(safe-area-inset-top,0px)) 12px 0;padding:9px 10px 9px 10px;border-radius:30px;flex:none}',
'#rzp .rz-hd .rz-lg{width:46px;height:46px;flex:none;filter:drop-shadow(0 4px 12px rgba(80,130,255,.55))}',
'#rzp .rz-hd .rz-lg svg{width:100%;height:100%;display:block}',
'#rzp .rz-hd .rz-t{flex:1;min-width:0}',
'#rzp .rz-nm{display:flex;align-items:center;gap:6px;font-size:20px;font-weight:800;letter-spacing:.2px;line-height:1.15}',
'#rzp .rz-rb{background:linear-gradient(90deg,#ff5f8f,#ffb84d,#5cf2a0,#3ac8ff,#9b7bff,#ff5f8f);background-size:200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;animation:rzRb 5s linear infinite}',
'#rzp .rz-sb{font-size:12.5px;font-weight:700;margin-top:1px;animation-duration:8s;animation-direction:reverse}',
'#rzp .rz-vf{display:inline-flex;flex:none;filter:drop-shadow(0 1px 5px rgba(20,120,255,.75)) drop-shadow(0 0 8px rgba(80,170,255,.45))}',
'#rzp .rz-ib{width:40px;height:40px;border-radius:50%;border:0;padding:0;color:var(--tx);display:grid;place-items:center;cursor:pointer;flex:none;-webkit-tap-highlight-color:transparent;transition:transform .2s}',
'#rzp .rz-ib:active{transform:scale(.88)}',
'#rzp .rz-ib svg{width:20px;height:20px;position:relative}',
/* pesan */
'#rzp .rz-ms{flex:1;min-height:0;overflow-y:auto;padding:16px 14px 10px;display:flex;flex-direction:column;gap:10px;-webkit-overflow-scrolling:touch}',
'#rzp .rz-m{max-width:84%;padding:10px 14px;border-radius:22px;font-size:15px;line-height:1.45;white-space:pre-wrap;word-break:break-word;animation:rzMsg .35s cubic-bezier(.34,1.56,.64,1) both;-webkit-user-select:text!important;user-select:text!important}',
'#rzp .rz-m.rz-ai{align-self:flex-start;border-bottom-left-radius:8px}',
'#rzp .rz-m.rz-me{align-self:flex-end;border-bottom-right-radius:8px;color:#fff;background:linear-gradient(135deg,rgba(52,232,158,.8),rgba(14,165,160,.62));border-color:rgba(255,255,255,.4);text-shadow:0 1px 2px rgba(0,0,0,.18)}',
'#rzp .rz-m.rz-er{color:#fff;background:linear-gradient(135deg,rgba(255,80,90,.62),rgba(190,30,50,.45));text-shadow:0 1px 2px rgba(0,0,0,.2)}',
'#rzp .rz-mt{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px}',
'#rzp .rz-mt img,#rzp .rz-mt video{width:132px;height:132px;object-fit:cover;border-radius:15px;display:block;background:rgba(0,0,0,.25)}',
'#rzp .rz-mt .rz-dc{display:flex;align-items:center;gap:8px;padding:8px 11px;border-radius:14px;background:rgba(255,255,255,.22);font-size:13px;font-weight:600;max-width:100%}',
'#rzp .rz-mt .rz-dc svg{width:18px;height:18px;flex:none}',
'#rzp .rz-mt .rz-dc span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:190px}',
'#rzp .rz-dots{display:inline-flex;gap:5px;align-items:center;height:20px}#rzp .rz-dots i{width:7px;height:7px;border-radius:50%;background:var(--tx);opacity:.6;animation:tdot 1s infinite}#rzp .rz-dots i:nth-child(2){animation-delay:.15s}#rzp .rz-dots i:nth-child(3){animation-delay:.3s}',
/* dock input */
'#rzp .rz-dock{position:relative;flex:none}',
'#rzp .rz-ps{display:flex;gap:8px;padding:0 16px 10px;overflow-x:auto}',
'#rzp .rz-ps:empty{display:none}',
'#rzp .rz-pi{position:relative;flex:none;width:66px;height:66px;border-radius:18px;overflow:hidden;display:grid;place-items:center;animation:rzPop .3s cubic-bezier(.34,1.56,.64,1) both}',
'#rzp .rz-pi img,#rzp .rz-pi video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}',
'#rzp .rz-pi .rz-dx{display:flex;flex-direction:column;align-items:center;gap:2px;font-size:10px;font-weight:800;text-transform:uppercase;position:relative;z-index:1}',
'#rzp .rz-pi .rz-dx svg{width:22px;height:22px}',
'#rzp .rz-pi .rz-rm{position:absolute;top:3px;right:3px;width:21px;height:21px;border-radius:50%;border:0;background:rgba(0,0,0,.55);color:#fff;padding:0;display:grid;place-items:center;z-index:2;cursor:pointer}',
'#rzp .rz-pi .rz-rm svg{width:12px;height:12px;stroke-width:3}',
'#rzp .rz-pi .rz-pl{position:absolute;left:4px;bottom:4px;z-index:1;color:#fff;background:rgba(0,0,0,.5);border-radius:8px;padding:1px 4px;display:grid;place-items:center}',
'#rzp .rz-pi .rz-pl svg{width:12px;height:12px}',
'#rzp .rz-in{display:flex;align-items:center;gap:6px;margin:0 12px calc(12px + env(safe-area-inset-bottom,0px));padding:7px;border-radius:34px}',
'#rzp .rz-in input[type=text]{flex:1;min-width:0;border:0;outline:0;background:transparent;color:var(--tx);font:inherit;font-size:16px;padding:10px 6px;-webkit-user-select:text!important;user-select:text!important}',
'#rzp .rz-in input::placeholder{color:var(--tx2)}',
'#rzp .rz-in .rz-ib{width:42px;height:42px;background:rgba(255,255,255,.14);box-shadow:inset 0 1px 1px var(--hi)}',
'#rzp .rz-in .rz-sd{width:46px;height:46px;border:0;border-radius:50%;color:#fff;cursor:pointer;display:grid;place-items:center;flex:none;padding:0;background:linear-gradient(145deg,#5cf2a0,#21c063 50%,#0ea5a0);box-shadow:0 6px 18px rgba(33,192,99,.5),inset 0 1.5px 1px rgba(255,255,255,.7),inset 0 -2px 3px rgba(0,0,0,.12);transition:transform .2s}',
'#rzp .rz-in .rz-sd:active{transform:scale(.88)}#rzp .rz-in .rz-sd:disabled{opacity:.5}#rzp .rz-in .rz-sd svg{width:21px;height:21px}',
/* menu lampiran */
'#rzp .rz-mn{position:absolute;left:12px;bottom:100%;margin-bottom:8px;padding:6px;border-radius:26px;display:none;min-width:200px;z-index:3}',
'#rzp .rz-mn.rz-on{display:block;animation:rzPop .28s cubic-bezier(.34,1.56,.64,1) both;transform-origin:bottom left}',
'#rzp .rz-mi{display:flex;align-items:center;gap:12px;width:100%;padding:9px 16px 9px 9px;border:0;border-radius:20px;background:none;color:var(--tx);font:inherit;font-size:15px;font-weight:700;cursor:pointer;text-align:left;position:relative}',
'#rzp .rz-mi:active{background:rgba(255,255,255,.18)}',
'#rzp .rz-mi i{width:36px;height:36px;border-radius:50%;display:grid;place-items:center;color:#fff;flex:none;box-shadow:inset 0 1px 1px rgba(255,255,255,.6),0 4px 10px rgba(0,0,0,.2)}',
'#rzp .rz-mi i svg{width:19px;height:19px}',
/* kamera */
'#rzp .rz-cam{position:absolute;inset:0;z-index:10;background:#000;display:flex;flex-direction:column;animation:rzPop .3s ease both;color:#fff}',
'#rzp .rz-cam video{flex:1;min-height:0;width:100%;object-fit:cover;background:#000}',
'#rzp .rz-cam video.rz-mir{transform:scaleX(-1)}',
'#rzp .rz-cam .rz-ct{position:absolute;left:0;right:0;top:0;display:flex;align-items:center;justify-content:space-between;padding:calc(12px + env(safe-area-inset-top,0px)) 14px 0}',
'#rzp .rz-cam .rz-tm{padding:6px 14px;border-radius:99px;font-size:14px;font-weight:700;font-variant-numeric:tabular-nums;display:none;align-items:center;gap:7px}',
'#rzp .rz-cam .rz-tm.rz-on{display:flex}#rzp .rz-cam .rz-tm::before{content:"";width:9px;height:9px;border-radius:50%;background:#ff3b4a;animation:rzRec 1s infinite}',
'#rzp .rz-cam .rz-cb{position:absolute;left:0;right:0;bottom:0;padding:18px 20px calc(22px + env(safe-area-inset-bottom,0px));display:flex;flex-direction:column;align-items:center;gap:18px}',
'#rzp .rz-cam .rz-sg{display:flex;padding:4px;border-radius:99px;gap:2px}',
'#rzp .rz-cam .rz-sg button{border:0;background:none;color:inherit;font:inherit;font-size:14px;font-weight:700;padding:7px 18px;border-radius:99px;cursor:pointer;position:relative;opacity:.75}',
'#rzp .rz-cam .rz-sg button.rz-on{background:rgba(255,255,255,.88);color:#111;opacity:1}',
'#rzp .rz-cam .rz-row{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;width:100%;max-width:340px}',
'#rzp .rz-cam .rz-row .rz-ib{justify-self:end}',
'#rzp .rz-cam .rz-sh{width:76px;height:76px;border-radius:50%;border:4px solid #fff;background:transparent;padding:0;cursor:pointer;display:grid;place-items:center;transition:transform .15s}',
'#rzp .rz-cam .rz-sh:active{transform:scale(.9)}',
'#rzp .rz-cam .rz-sh i{width:58px;height:58px;border-radius:50%;background:#fff;transition:all .2s}',
'#rzp .rz-cam.rz-vd .rz-sh i{background:#ff3b4a}',
'#rzp .rz-cam.rz-rc .rz-sh i{width:30px;height:30px;border-radius:9px}',
'#rzp .rz-cam .rz-fl{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none}',
'#rzp .rz-cam .rz-fl.rz-go{animation:rzFlash .35s ease-out}',
'@keyframes rzFlash{from{opacity:.85}to{opacity:0}}',
'#rzp .rz-tt{position:absolute;left:50%;top:calc(80px + env(safe-area-inset-top,0px));transform:translateX(-50%);z-index:20;padding:10px 18px;border-radius:99px;font-size:14px;font-weight:600;max-width:86%;text-align:center;animation:rzPop .25s ease both}',
'@media (prefers-reduced-motion:reduce){#rzfab,#rzfab::before,#rzp,#rzp .rz-m,#rzp .rz-rb{animation:none!important}}'
].join('');
document.head.appendChild(css);

/* ===== suara ===== */
var ac=null;
function soundOn(){try{return JSON.parse(localStorage.getItem('rc_set')||'{}').sound!==false}catch(e){return true}}
function tone(t,f1,f2,d,v){var o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+d+.05)}
function sfx(kind){
 if(!soundOn())return;
 try{var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;if(!ac)ac=new AC();if(ac.state==='suspended')ac.resume();var t=ac.currentTime;
  if(kind==='open'){tone(t,420,900,.14,.3);tone(t+.07,900,1400,.16,.22);tone(t+.16,1568,1568,.35,.16);tone(t+.24,2093,2093,.4,.12)}
  else if(kind==='close'){tone(t,900,380,.18,.22)}
  else if(kind==='send'){tone(t,700,1000,.09,.2)}
  else{tone(t,988,988,.12,.18);tone(t+.1,1319,1319,.25,.16)}
 }catch(e){}
}

/* ===== tombol melayang ===== */
var fab=document.createElement('button');fab.id='rzfab';fab.type='button';fab.setAttribute('aria-label',C.name||'Rafz AI');fab.innerHTML=logo();fab.style.display='none';
document.body.appendChild(fab);
var open=false;
function sync(){var on=!!document.getElementById('pager')&&window.rcTab==='chats'&&!document.getElementById('splash')&&!open;if(fab.style.display!==(on?'':'none'))fab.style.display=on?'':'none'}
var raf=0;function qs(){if(raf)return;raf=requestAnimationFrame(function(){raf=0;sync()})}
new MutationObserver(qs).observe(document.body,{childList:true,subtree:true});
window.addEventListener('rctab',sync);
sync();
fab.addEventListener('click',function(){
 sfx('open');fab.classList.remove('press');void fab.offsetWidth;fab.classList.add('press');
 if(navigator.vibrate)try{navigator.vibrate(15)}catch(e){}
 setTimeout(openPanel,180);
});
fab.addEventListener('animationend',function(e){if(e.animationName==='rzPress'){fab.classList.remove('press')}});

/* ===== riwayat + panggilan AI ===== */
var hist=[];try{hist=JSON.parse(localStorage.getItem('rz_hist')||'[]').filter(function(m){return m&&(m.role==='user'||m.role==='assistant')&&typeof m.content==='string'}).slice(-30)}catch(e){}
function save(){try{localStorage.setItem('rz_hist',JSON.stringify(hist.slice(-30)))}catch(e){}}
function buildContent(text,imgs){
 if(!imgs.length)return text;
 if(C.provider==='anthropic'){var a=imgs.map(function(u){return{type:'image',source:{type:'base64',media_type:'image/jpeg',data:u.split(',')[1]}}});a.push({type:'text',text:text});return a}
 var b=[{type:'text',text:text}];imgs.forEach(function(u){b.push({type:'image_url',image_url:{url:u}})});return b;
}
function ask(cur){
 var key=C.apiKey;if(!key||/ISI_API_KEY/.test(key))return Promise.reject(new Error('nokey'));
 var sys=C.system||'Kamu adalah Rafz AI.',msgs=hist.slice(-20).map(function(m){return{role:m.role,content:m.content}}),an=C.provider==='anthropic',hd={'Content-Type':'application/json'},body;
 if(cur!=null&&msgs.length)msgs[msgs.length-1].content=cur;
 while(msgs.length&&msgs[0].role!=='user')msgs.shift();
 if(an){hd['x-api-key']=key;hd['anthropic-version']='2023-06-01';hd['anthropic-dangerous-direct-browser-access']='true';body={model:C.model,max_tokens:C.maxTokens||1024,system:sys,messages:msgs}}
 else{hd.Authorization='Bearer '+key;body={model:C.model,max_tokens:C.maxTokens||1024,messages:[{role:'system',content:sys}].concat(msgs)}}
 return fetch(C.endpoint,{method:'POST',headers:hd,body:JSON.stringify(body)}).then(function(r){return r.json().catch(function(){return {}}).then(function(j){
  if(!r.ok){var m=j.error&&(j.error.message||j.error);if(Array.isArray(j)&&j[0]&&j[0].error)m=j[0].error.message;throw new Error(typeof m==='string'?m:('HTTP '+r.status))}
  var t=an?(j.content||[]).map(function(b){return b.text||''}).join(''):(j.choices&&j.choices[0]&&j.choices[0].message&&j.choices[0].message.content)||'';
  if(!t)throw new Error('Respons kosong');return t.trim()})});
}

/* ===== pemrosesan lampiran ===== */
function readImg(file,max,q){return new Promise(function(ok,no){var u=URL.createObjectURL(file),im=new Image();im.onload=function(){var w=im.naturalWidth,h=im.naturalHeight,s=Math.min(1,max/Math.max(w,h)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*s));c.height=Math.max(1,Math.round(h*s));var x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',q))};im.onerror=function(){URL.revokeObjectURL(u);no(new Error('img'))};im.src=u})}
function vidFrames(file){return new Promise(function(ok){
 var u=URL.createObjectURL(file),v=document.createElement('video'),out=[],dur=0,done=false;
 v.muted=true;v.playsInline=true;v.preload='auto';v.src=u;
 function fin(){if(done)return;done=true;clearTimeout(to);URL.revokeObjectURL(u);ok({frames:out,dur:dur})}
 var to=setTimeout(fin,15000);v.onerror=fin;
 v.onloadedmetadata=function(){
  dur=isFinite(v.duration)?v.duration:0;
  var ts=dur>0?[.08,.5,.92].map(function(f){return Math.max(.01,Math.min(dur-.05,dur*f))}):[.01],i=0;
  function grab(){if(i>=ts.length){fin();return}v.currentTime=ts[i]}
  v.onseeked=function(){try{var W=v.videoWidth||640,H=v.videoHeight||360,s=Math.min(1,640/Math.max(W,H)),c=document.createElement('canvas');c.width=Math.round(W*s);c.height=Math.round(H*s);c.getContext('2d').drawImage(v,0,0,c.width,c.height);out.push(c.toDataURL('image/jpeg',.72))}catch(e){}i++;grab()};
  grab();
 };
})}
var TEXTX=/\.(txt|md|markdown|csv|tsv|json|xml|html?|css|js|jsx|ts|tsx|py|java|c|h|cpp|cs|go|rs|php|rb|sh|sql|ya?ml|ini|log|svg)$/i;
function loadPdfJs(){if(window.pdfjsLib)return Promise.resolve(window.pdfjsLib);return new Promise(function(ok,no){var s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';s.onload=function(){try{window.pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'}catch(e){}ok(window.pdfjsLib)};s.onerror=function(){no(new Error('pdfjs'))};document.head.appendChild(s)})}
function pdfText(f){return loadPdfJs().then(function(L){return f.arrayBuffer().then(function(b){return L.getDocument({data:b}).promise}).then(function(d){var n=Math.min(d.numPages,30),out='',chain=Promise.resolve();for(var i=1;i<=n;i++)(function(i){chain=chain.then(function(){if(out.length>30000)return;return d.getPage(i).then(function(p){return p.getTextContent()}).then(function(tc){out+=tc.items.map(function(x){return x.str}).join(' ')+'\n'})})})(i);return chain.then(function(){return out})})})}
function docxText(f){return f.arrayBuffer().then(function(buf){
 var dv=new DataView(buf),u8=new Uint8Array(buf),dec=new TextDecoder(),e=-1,i;
 for(i=buf.byteLength-22;i>=Math.max(0,buf.byteLength-65557);i--){if(dv.getUint32(i,true)===0x06054b50){e=i;break}}
 if(e<0)throw new Error('zip');
 var n=dv.getUint16(e+10,true),p=dv.getUint32(e+16,true);
 for(i=0;i<n;i++){
  if(dv.getUint32(p,true)!==0x02014b50)break;
  var method=dv.getUint16(p+10,true),cs=dv.getUint32(p+20,true),nl=dv.getUint16(p+28,true),el=dv.getUint16(p+30,true),cl=dv.getUint16(p+32,true),off=dv.getUint32(p+42,true),name=dec.decode(u8.subarray(p+46,p+46+nl));
  p+=46+nl+el+cl;
  if(name==='word/document.xml'){
   var st=off+30+dv.getUint16(off+26,true)+dv.getUint16(off+28,true),data=u8.subarray(st,st+cs),get;
   if(method===0)get=Promise.resolve(data);
   else if(typeof DecompressionStream==='undefined')return Promise.reject(new Error('ds'));
   else get=new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer().then(function(a){return new Uint8Array(a)});
   return get.then(function(d){return dec.decode(d).replace(/<\/w:p>/g,'\n').replace(/<w:tab\/>/g,'\t').replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&apos;/g,"'")});
  }
 }
 throw new Error('nodoc');
})}
function docText(f){var n=f.name||'',t=f.type||'';
 if(t.indexOf('text/')===0||TEXTX.test(n))return f.text();
 if(/\.pdf$/i.test(n)||t==='application/pdf')return pdfText(f);
 if(/\.docx$/i.test(n))return docxText(f);
 return Promise.resolve('');
}
function prepare(files){
 var out={text:'',imgs:[]},chain=Promise.resolve();
 files.forEach(function(a){chain=chain.then(function(){
  if(a.k==='image'){return readImg(a.f,1280,.82).then(function(d){out.imgs.push(d)},function(){out.text+=TX.bad(a.name)})}
  if(a.k==='video'){return vidFrames(a.f).then(function(r){r.frames.slice(0,3).forEach(function(d){out.imgs.push(d)});out.text+=TX.vid(a.name,Math.round(r.dur),r.frames.length)})}
  return docText(a.f).catch(function(){return ''}).then(function(t){t=(t||'').trim();if(!t){out.text+=TX.dn(a.name);return}out.text+=TX.dt(a.name)+t.slice(0,24000)+(t.length>24000?TX.cut:'')});
 })});
 return chain.then(function(){out.imgs=out.imgs.slice(0,8);return out});
}

/* ===== panel ===== */
function isDark(){var t=document.documentElement.getAttribute('data-theme');if(t==='dark')return true;if(t==='light')return false;return matchMedia('(prefers-color-scheme: dark)').matches}
function buildBg(){
 var bg=document.createElement('div');bg.className='rz-bg';
 var src=document.getElementById('bgx'),r=document.documentElement,cs=getComputedStyle(r);
 if(src){
  bg.style.backgroundColor=getComputedStyle(src).backgroundColor;
  if(src.classList.contains('ph')&&src.style.backgroundImage){
   bg.style.backgroundImage=src.style.backgroundImage;bg.style.backgroundSize='cover';bg.style.backgroundPosition='center';
   var ov=document.createElement('div');ov.className='rz-ov';ov.style.background=cs.getPropertyValue('--ov');bg.appendChild(ov);
  }else if(r.getAttribute('data-wall')==='abstract'){
   var sv=src.querySelector('svg');if(sv){bg.style.background=cs.getPropertyValue('--base')||bg.style.backgroundColor;bg.appendChild(sv.cloneNode(true))}
  }
 }
 return bg;
}
function openPanel(){
 if(open)return;open=true;sync();
 var p=document.createElement('div');p.id='rzp';p.setAttribute('data-dk',isDark()?'1':'0');
 p.appendChild(buildBg());
 var body=document.createElement('div');
 body.innerHTML='<div class="rz-hd rz-g"><div class="rz-lg">'+logo()+'</div><div class="rz-t"><div class="rz-nm"><span class="rz-rb"></span>'+seal(21)+'</div><div class="rz-sb rz-rb"></div></div><button class="rz-ib rz-g rz-cl" type="button">'+ico('trash')+'</button><button class="rz-ib rz-g rz-x" type="button">'+ico('x')+'</button></div>'
 +'<div class="rz-ms"></div>'
 +'<div class="rz-dock"><div class="rz-mn rz-g"><button class="rz-mi" data-a="img" type="button"><i style="background:linear-gradient(135deg,#ff9a5c,#ff4f8b)">'+ico('img')+'</i>'+TX.photo+'</button><button class="rz-mi" data-a="vid" type="button"><i style="background:linear-gradient(135deg,#7c5cff,#3ac8ff)">'+ico('vid')+'</i>'+TX.video+'</button><button class="rz-mi" data-a="doc" type="button"><i style="background:linear-gradient(135deg,#ffd36a,#ff9a3c)">'+ico('doc')+'</i>'+TX.doc+'</button><button class="rz-mi" data-a="cam" type="button"><i style="background:linear-gradient(135deg,#43f5a6,#16c6e0)">'+ico('cam')+'</i>'+TX.cam+'</button></div>'
 +'<div class="rz-ps"></div><div class="rz-in rz-g"><button class="rz-ib rz-pl" type="button" aria-label="+">'+ico('plus')+'</button><button class="rz-ib rz-cm" type="button" aria-label="'+TX.cam+'">'+ico('cam')+'</button><input type="text" autocomplete="off" maxlength="2000"><button class="rz-sd" type="button" aria-label="Send">'+ico('send')+'</button></div></div>';
 while(body.firstChild)p.appendChild(body.firstChild);
 var ms=p.querySelector('.rz-ms'),inp=p.querySelector('input[type=text]'),sd=p.querySelector('.rz-sd'),mn=p.querySelector('.rz-mn'),ps=p.querySelector('.rz-ps');
 p.querySelector('.rz-nm .rz-rb').textContent=C.name||TX.title;p.querySelector('.rz-sb').textContent=TX.sub;p.querySelector('.rz-cl').setAttribute('aria-label',TX.clr);inp.placeholder=TX.ph;
 var att=[],urls=[],camClose=null,tT=0;
 function toast(t){var o=p.querySelector('.rz-tt');if(o)o.remove();var d=document.createElement('div');d.className='rz-tt rz-g';d.textContent=t;p.appendChild(d);clearTimeout(tT);tT=setTimeout(function(){d.remove()},2600)}
 function mkInput(acc,multi,cap){var i=document.createElement('input');i.type='file';i.accept=acc;if(multi)i.multiple=true;if(cap)i.setAttribute('capture',cap);i.hidden=true;i.onchange=function(){var fs=Array.prototype.slice.call(i.files||[]);i.value='';addFiles(fs)};p.appendChild(i);return i}
 var fImg=mkInput('image/*',true),fVid=mkInput('video/*',true),fDoc=mkInput('application/pdf,.pdf,.doc,.docx,.txt,.md,.csv,.tsv,.json,.xml,.html,.css,.js,.ts,.py,.java,.c,.cpp,.log,.yml,.yaml,.sql,.rtf,text/*',true),fCap=mkInput('image/*',false,'environment');
 function kind(f){var t=f.type||'';if(t.indexOf('image/')===0)return 'image';if(t.indexOf('video/')===0)return 'video';return 'doc'}
 function ext(n){var m=/\.([a-z0-9]+)$/i.exec(n||'');return m?m[1].slice(0,4):'file'}
 function addFiles(fs){
  fs.forEach(function(f){
   if(att.length>=4){toast(TX.max);return}
   if(f.size>25*1024*1024){toast(TX.big);return}
   var k=kind(f),a={k:k,f:f,name:f.name||(k==='image'?'foto.jpg':k==='video'?'video.mp4':'file')};
   if(k!=='doc'){a.url=URL.createObjectURL(f);urls.push(a.url)}
   att.push(a);
  });renderAtt();
 }
 function renderAtt(){
  ps.textContent='';
  att.forEach(function(a,idx){
   var d=document.createElement('div');d.className='rz-pi rz-g';
   if(a.k==='image'){var im=new Image();im.src=a.url;d.appendChild(im)}
   else if(a.k==='video'){var v=document.createElement('video');v.src=a.url+'#t=0.1';v.muted=true;v.playsInline=true;v.preload='metadata';d.appendChild(v);var pl=document.createElement('span');pl.className='rz-pl';pl.innerHTML=ico('vid');d.appendChild(pl)}
   else{var x=document.createElement('div');x.className='rz-dx';x.innerHTML=ico('doc');var s=document.createElement('span');s.textContent=ext(a.name);x.appendChild(s);d.appendChild(x)}
   var rm=document.createElement('button');rm.type='button';rm.className='rz-rm';rm.innerHTML=ico('x');rm.onclick=function(){att.splice(idx,1);renderAtt()};d.appendChild(rm);ps.appendChild(d);
  });
 }
 function add(role,text,er){var d=document.createElement('div');d.className='rz-m rz-g '+(role==='user'?'rz-me':'rz-ai')+(er?' rz-er':'');d.textContent=text;ms.appendChild(d);ms.scrollTop=ms.scrollHeight;return d}
 function addUser(t,files){
  var d=document.createElement('div');d.className='rz-m rz-g rz-me';
  if(files.length){var g=document.createElement('div');g.className='rz-mt';
   files.forEach(function(a){
    if(a.k==='image'){var im=new Image();im.src=a.url;g.appendChild(im)}
    else if(a.k==='video'){var v=document.createElement('video');v.src=a.url;v.controls=true;v.playsInline=true;v.preload='metadata';g.appendChild(v)}
    else{var c=document.createElement('div');c.className='rz-dc';c.innerHTML=ico('doc');var s=document.createElement('span');s.textContent=a.name;c.appendChild(s);g.appendChild(c)}
   });d.appendChild(g)}
  if(t){var s2=document.createElement('span');s2.textContent=t;d.appendChild(s2)}
  ms.appendChild(d);ms.scrollTop=ms.scrollHeight;
 }
 add('assistant',TX.hi);hist.forEach(function(m){add(m.role,m.content)});
 /* menu lampiran */
 function menu(on){mn.classList.toggle('rz-on',on==null?!mn.classList.contains('rz-on'):on)}
 p.querySelector('.rz-pl').onclick=function(e){e.stopPropagation();menu()};
 p.addEventListener('click',function(e){if(!mn.contains(e.target))menu(false)});
 mn.addEventListener('click',function(e){var b=e.target.closest('.rz-mi');if(!b)return;e.stopPropagation();menu(false);var a=b.getAttribute('data-a');if(a==='img')fImg.click();else if(a==='vid')fVid.click();else if(a==='doc')fDoc.click();else openCam()});
 p.querySelector('.rz-cm').onclick=function(){openCam()};
 /* kamera */
 function openCam(){
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){fCap.click();return}
  var face='environment',mode='photo',stream=null,rec=null,chunks=[],tm=0,t0=0,recording=false;
  var o=document.createElement('div');o.className='rz-cam';
  o.innerHTML='<video playsinline muted autoplay></video><div class="rz-fl"></div><div class="rz-ct"><button class="rz-ib rz-g rz-cx" type="button">'+ico('x')+'</button><div class="rz-tm rz-g">0:00</div><span style="width:40px"></span></div><div class="rz-cb"><div class="rz-sg rz-g"><button type="button" data-m="photo" class="rz-on">'+TX.mPhoto+'</button><button type="button" data-m="video">'+TX.mVideo+'</button></div><div class="rz-row"><span></span><button class="rz-sh" type="button" aria-label="Shutter"><i></i></button><button class="rz-ib rz-g rz-fp" type="button">'+ico('flip')+'</button></div></div>';
  p.appendChild(o);
  var v=o.querySelector('video'),tmEl=o.querySelector('.rz-tm'),fl=o.querySelector('.rz-fl');
  function stopStream(){if(stream){stream.getTracks().forEach(function(t){t.stop()});stream=null}}
  function close(){clearInterval(tm);if(rec&&recording){rec.onstop=null;try{rec.stop()}catch(e){}}recording=false;stopStream();o.remove();camClose=null}
  camClose=close;
  function start(noAudio){
   stopStream();
   var want=mode==='video'&&!noAudio;
   navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:face},width:{ideal:1280},height:{ideal:720}},audio:want}).then(function(s){
    if(!o.isConnected){s.getTracks().forEach(function(t){t.stop()});return}
    stream=s;v.srcObject=s;v.classList.toggle('rz-mir',face==='user');var pr=v.play();if(pr&&pr.catch)pr.catch(function(){});
   },function(){if(want){start(true);return}toast(TX.camErr);close()});
  }
  function fmt(s){return Math.floor(s/60)+':'+('0'+(s%60)).slice(-2)}
  function setMode(m){if(recording)return;mode=m;o.classList.toggle('rz-vd',m==='video');o.querySelectorAll('.rz-sg button').forEach(function(b){b.classList.toggle('rz-on',b.getAttribute('data-m')===m)});start()}
  o.querySelector('.rz-cx').onclick=close;
  o.querySelector('.rz-fp').onclick=function(){if(recording)return;face=face==='user'?'environment':'user';start()};
  o.querySelectorAll('.rz-sg button').forEach(function(b){b.onclick=function(){setMode(b.getAttribute('data-m'))}});
  function stopRec(){if(rec&&recording){recording=false;clearInterval(tm);o.classList.remove('rz-rc');tmEl.classList.remove('rz-on');try{rec.stop()}catch(e){close()}}}
  o.querySelector('.rz-sh').onclick=function(){
   if(!stream)return;
   if(mode==='photo'){
    var W=v.videoWidth,H=v.videoHeight;if(!W||!H)return;
    var c=document.createElement('canvas');c.width=W;c.height=H;c.getContext('2d').drawImage(v,0,0,W,H);
    fl.classList.remove('rz-go');void fl.offsetWidth;fl.classList.add('rz-go');
    c.toBlob(function(b){if(!b)return;addFiles([new File([b],'kamera-'+Date.now()+'.jpg',{type:'image/jpeg'})]);close()},'image/jpeg',.9);
    return;
   }
   if(recording){stopRec();return}
   if(typeof MediaRecorder==='undefined'){toast(TX.camErr);return}
   var mime='';['video/mp4','video/webm;codecs=vp9,opus','video/webm'].some(function(m){try{if(MediaRecorder.isTypeSupported(m)){mime=m;return true}}catch(e){}return false});
   try{rec=new MediaRecorder(stream,mime?{mimeType:mime}:undefined)}catch(e){toast(TX.camErr);return}
   chunks=[];
   rec.ondataavailable=function(e){if(e.data&&e.data.size)chunks.push(e.data)};
   rec.onstop=function(){var type=((rec&&rec.mimeType)||mime||'video/webm').split(';')[0],b=new Blob(chunks,{type:type});addFiles([new File([b],'video-'+Date.now()+'.'+(/mp4/.test(type)?'mp4':'webm'),{type:type})]);close()};
   rec.start();recording=true;o.classList.add('rz-rc');tmEl.classList.add('rz-on');t0=Date.now();tmEl.textContent='0:00';
   tm=setInterval(function(){var s=Math.round((Date.now()-t0)/1000);tmEl.textContent=fmt(s);if(s>=60)stopRec()},500);
  };
  start();
 }
 /* kirim */
 var busy=false;
 function send(){
  var t=inp.value.trim();if((!t&&!att.length)||busy)return;
  var files=att.slice();att.length=0;renderAtt();inp.value='';busy=true;sd.disabled=true;menu(false);
  addUser(t,files);sfx('send');
  var label=files.map(function(a){return (a.k==='image'?'🖼 ':a.k==='video'?'🎬 ':'📄 ')+a.name}).join(', ');
  hist.push({role:'user',content:(label?'['+label+'] ':'')+(t||'')});save();
  var th=document.createElement('div');th.className='rz-m rz-ai rz-g';th.innerHTML='<span class="rz-dots"><i></i><i></i><i></i></span>';ms.appendChild(th);ms.scrollTop=ms.scrollHeight;
  (files.length?prepare(files):Promise.resolve({text:'',imgs:[]})).then(function(pr){
   var full=(t||(files.length?TX.ana:''))+pr.text;
   return ask(buildContent(full,pr.imgs));
  }).then(function(r){th.remove();add('assistant',r);hist.push({role:'assistant',content:r});save();sfx('recv')},function(e){
   th.remove();hist.pop();save();
   add('assistant',e&&e.message==='nokey'?TX.nokey:(e&&e.name==='TypeError'?TX.net+' ['+((function(){try{return new URL(C.endpoint).host}catch(x){return 'endpoint?'}})())+']':TX.err+((e&&e.message)||'')),true);
  }).then(function(){busy=false;sd.disabled=false;inp.focus()});
 }
 sd.onclick=send;inp.onkeydown=function(e){if(e.key==='Enter'){e.preventDefault();send()}};
 p.querySelector('.rz-cl').onclick=function(){hist=[];save();ms.textContent='';add('assistant',TX.hi)};
 function close(){sfx('close');if(camClose)camClose();p.classList.add('out');setTimeout(function(){urls.forEach(function(u){URL.revokeObjectURL(u)});p.remove();open=false;sync()},240)}
 p.querySelector('.rz-x').onclick=close;
 document.body.appendChild(p);
 setTimeout(function(){ms.scrollTop=ms.scrollHeight},50);
}
})();
