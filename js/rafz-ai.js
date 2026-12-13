/* Rafz AI: tombol melayang di halaman utama + panel obrolan dengan AI */
(function(){
var C=window.RAFZ_AI||{},EN=window.LANG==='en';
var TX=EN?{title:'Rafz AI',sub:'AI assistant',ph:'Ask Rafz AI…',hi:'Hi! I\'m Rafz AI. What would you like to ask?',clr:'Clear',nokey:'Rafz AI isn\'t set up yet. Put your API key in js/ai-config.js.',err:'Sorry, something went wrong: ',think:'Thinking…',net:'Network problem, try again.'}
:{title:'Rafz AI',sub:'Asisten AI',ph:'Tanya Rafz AI…',hi:'Halo! Aku Rafz AI. Mau tanya apa?',clr:'Hapus',nokey:'Rafz AI belum diatur. Isi API key di js/ai-config.js.',err:'Maaf, terjadi masalah: ',think:'Berpikir…',net:'Jaringan bermasalah, coba lagi.'};
var css=document.createElement('style');
css.textContent='#rzfab{position:fixed;right:18px;bottom:calc(104px + env(safe-area-inset-bottom,0px));width:60px;height:60px;border-radius:50%;border:0;padding:0;z-index:40;cursor:pointer;display:grid;place-items:center;color:#fff;background:linear-gradient(135deg,#5cf2a0,#21c063 45%,#0ea5a0);box-shadow:0 10px 28px rgba(33,192,99,.55),inset 0 1px 1px rgba(255,255,255,.55);animation:rzIn .6s cubic-bezier(.34,1.56,.64,1) both,rzBounce 2.4s ease-in-out 1s infinite;-webkit-tap-highlight-color:transparent;touch-action:manipulation}'
+'#rzfab::before{content:"";position:absolute;inset:-2px;border-radius:50%;border:2px solid rgba(92,242,160,.7);animation:rzPulse 2.4s ease-out 1s infinite;pointer-events:none}'
+'#rzfab svg{width:30px;height:30px;filter:drop-shadow(0 2px 4px rgba(0,0,0,.25))}'
+'#rzfab.press{animation:rzPress .45s cubic-bezier(.34,1.56,.64,1) both}'
+'@keyframes rzIn{from{opacity:0;transform:scale(.2) translateY(40px)}to{opacity:1;transform:none}}'
+'@keyframes rzBounce{0%,100%{transform:translateY(0) scale(1,1)}12%{transform:translateY(0) scale(1.1,.88)}38%{transform:translateY(-16px) scale(.94,1.08)}55%{transform:translateY(0) scale(1.06,.94)}68%{transform:translateY(-5px) scale(1)}80%{transform:translateY(0) scale(1)}}'
+'@keyframes rzPulse{0%{opacity:.8;transform:scale(1)}100%{opacity:0;transform:scale(1.7)}}'
+'@keyframes rzPress{0%{transform:scale(1)}30%{transform:scale(.8)}65%{transform:scale(1.18)}100%{transform:scale(1)}}'
+'#rzp{position:fixed;inset:0;z-index:250;display:flex;flex-direction:column;background:rgba(5,9,13,.82);-webkit-backdrop-filter:blur(22px) saturate(1.4);backdrop-filter:blur(22px) saturate(1.4);color:#fff;animation:rzPanel .45s cubic-bezier(.34,1.3,.5,1) both;transform-origin:calc(100% - 48px) calc(100% - 134px)}'
+'#rzp.out{animation:rzPanelOut .25s ease-in both}'
+'@keyframes rzPanel{from{opacity:0;transform:scale(.2);border-radius:50%}to{opacity:1;transform:none}}'
+'@keyframes rzPanelOut{to{opacity:0;transform:scale(.3)}}'
+'#rzp .hd{display:flex;align-items:center;gap:10px;padding:calc(12px + env(safe-area-inset-top,0px)) 14px 12px;border-bottom:1px solid rgba(255,255,255,.1)}'
+'#rzp .hd .ic{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,#5cf2a0,#21c063 45%,#0ea5a0);flex:none}'
+'#rzp .hd .ic svg{width:22px;height:22px}'
+'#rzp .hd .t{flex:1;min-width:0}#rzp .hd .t b{display:block;font-size:17px}#rzp .hd .t span{font-size:12px;opacity:.65}'
+'#rzp .hd button{background:rgba(255,255,255,.12);border:0;color:#fff;border-radius:99px;padding:9px 14px;font:inherit;font-size:13px;cursor:pointer}'
+'#rzp .ms{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;-webkit-overflow-scrolling:touch}'
+'#rzp .m{max-width:84%;padding:10px 14px;border-radius:18px;font-size:15px;line-height:1.45;white-space:pre-wrap;word-break:break-word;animation:rzMsg .35s cubic-bezier(.34,1.56,.64,1) both;-webkit-user-select:text!important;user-select:text!important}'
+'#rzp .m.ai{align-self:flex-start;background:rgba(255,255,255,.12);border-bottom-left-radius:6px}'
+'#rzp .m.me{align-self:flex-end;background:linear-gradient(135deg,#21c063,#0ea5a0);border-bottom-right-radius:6px}'
+'#rzp .m.er{background:rgba(214,48,49,.35)}'
+'#rzp .dots{display:inline-flex;gap:5px;align-items:center;height:20px}#rzp .dots i{width:7px;height:7px;border-radius:50%;background:#fff;opacity:.6;animation:tdot 1s infinite}#rzp .dots i:nth-child(2){animation-delay:.15s}#rzp .dots i:nth-child(3){animation-delay:.3s}'
+'@keyframes rzMsg{from{opacity:0;transform:translateY(12px) scale(.92)}to{opacity:1;transform:none}}'
+'#rzp .in{display:flex;gap:8px;padding:10px 12px calc(12px + env(safe-area-inset-bottom,0px));border-top:1px solid rgba(255,255,255,.1)}'
+'#rzp .in input{flex:1;min-width:0;border:0;outline:0;border-radius:99px;padding:13px 18px;background:rgba(255,255,255,.14);color:#fff;font:inherit;font-size:16px;-webkit-user-select:text!important;user-select:text!important}'
+'#rzp .in input::placeholder{color:rgba(255,255,255,.55)}'
+'#rzp .in button{width:48px;height:48px;border-radius:50%;border:0;color:#fff;cursor:pointer;display:grid;place-items:center;background:linear-gradient(135deg,#21c063,#0ea5a0);flex:none}'
+'#rzp .in button:disabled{opacity:.5}#rzp .in button svg{width:22px;height:22px}'
+'@media (prefers-reduced-motion:reduce){#rzfab,#rzfab::before,#rzp,#rzp .m{animation:none!important}}';
document.head.appendChild(css);
var SPARK='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l1.9 5.6L19.5 9.5l-5.6 1.9L12 17l-1.9-5.6L4.5 9.5l5.6-1.9L12 2z"/><path d="M19 15l.9 2.6L22.5 18.5l-2.6.9L19 22l-.9-2.6-2.6-.9 2.6-.9L19 15z" opacity=".85"/><path d="M5 14l.7 1.8L7.5 16.5l-1.8.7L5 19l-.7-1.8L2.5 16.5l1.8-.7L5 14z" opacity=".7"/></svg>';
var SEND='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2 11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></svg>';
/* suara */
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
/* tombol melayang */
var fab=document.createElement('button');fab.id='rzfab';fab.type='button';fab.setAttribute('aria-label',C.name||'Rafz AI');fab.innerHTML=SPARK;fab.style.display='none';
document.body.appendChild(fab);
var open=false;
function sync(){var on=!!document.getElementById('pager')&&!document.getElementById('splash')&&!open;if(fab.style.display!==(on?'':'none'))fab.style.display=on?'':'none'}
var raf=0;function qs(){if(raf)return;raf=requestAnimationFrame(function(){raf=0;sync()})}
new MutationObserver(qs).observe(document.body,{childList:true,subtree:true});
sync();
fab.addEventListener('click',function(){
 sfx('open');fab.classList.remove('press');void fab.offsetWidth;fab.classList.add('press');
 if(navigator.vibrate)try{navigator.vibrate(15)}catch(e){}
 setTimeout(openPanel,180);
});
fab.addEventListener('animationend',function(e){if(e.animationName==='rzPress'){fab.classList.remove('press')}});
/* AI */
var hist=[];try{hist=JSON.parse(localStorage.getItem('rz_hist')||'[]').filter(function(m){return m&&(m.role==='user'||m.role==='assistant')&&typeof m.content==='string'}).slice(-30)}catch(e){}
function save(){try{localStorage.setItem('rz_hist',JSON.stringify(hist.slice(-30)))}catch(e){}}
function ask(){
 var key=C.apiKey;if(!key||/ISI_API_KEY/.test(key))return Promise.reject(new Error('nokey'));
 var sys=C.system||'Kamu adalah Rafz AI.',msgs=hist.slice(-20),an=C.provider==='anthropic',hd={'Content-Type':'application/json'},body;
 if(an){hd['x-api-key']=key;hd['anthropic-version']='2023-06-01';hd['anthropic-dangerous-direct-browser-access']='true';body={model:C.model,max_tokens:C.maxTokens||1024,system:sys,messages:msgs}}
 else{hd.Authorization='Bearer '+key;body={model:C.model,max_tokens:C.maxTokens||1024,messages:[{role:'system',content:sys}].concat(msgs)}}
 return fetch(C.endpoint,{method:'POST',headers:hd,body:JSON.stringify(body)}).then(function(r){return r.json().catch(function(){return {}}).then(function(j){
  if(!r.ok){var m=j.error&&(j.error.message||j.error);if(Array.isArray(j)&&j[0]&&j[0].error)m=j[0].error.message;throw new Error(typeof m==='string'?m:('HTTP '+r.status))}
  var t=an?(j.content||[]).map(function(b){return b.text||''}).join(''):(j.choices&&j.choices[0]&&j.choices[0].message&&j.choices[0].message.content)||'';
  if(!t)throw new Error('Respons kosong');return t.trim()})});
}
function openPanel(){
 if(open)return;open=true;sync();
 var p=document.createElement('div');p.id='rzp';
 p.innerHTML='<div class="hd"><div class="ic">'+SPARK+'</div><div class="t"><b></b><span></span></div><button class="cl" type="button"></button><button class="x" type="button">✕</button></div><div class="ms"></div><div class="in"><input type="text" autocomplete="off" maxlength="2000"><button type="button" aria-label="Send">'+SEND+'</button></div>';
 p.querySelector('.t b').textContent=C.name||TX.title;p.querySelector('.t span').textContent=TX.sub;p.querySelector('.cl').textContent=TX.clr;
 var ms=p.querySelector('.ms'),inp=p.querySelector('input'),sd=p.querySelector('.in button');inp.placeholder=TX.ph;
 function add(role,text,er){var d=document.createElement('div');d.className='m '+(role==='user'?'me':'ai')+(er?' er':'');d.textContent=text;ms.appendChild(d);ms.scrollTop=ms.scrollHeight;return d}
 add('assistant',TX.hi);hist.forEach(function(m){add(m.role,m.content)});
 var busy=false;
 function send(){
  var t=inp.value.trim();if(!t||busy)return;inp.value='';busy=true;sd.disabled=true;
  add('user',t);hist.push({role:'user',content:t});save();sfx('send');
  var th=document.createElement('div');th.className='m ai';th.innerHTML='<span class="dots"><i></i><i></i><i></i></span>';ms.appendChild(th);ms.scrollTop=ms.scrollHeight;
  ask().then(function(r){th.remove();add('assistant',r);hist.push({role:'assistant',content:r});save();sfx('recv')},function(e){
   th.remove();hist.pop();save();
   add('assistant',e&&e.message==='nokey'?TX.nokey:(e&&e.name==='TypeError'?TX.net:TX.err+((e&&e.message)||'')),true);
  }).then(function(){busy=false;sd.disabled=false;inp.focus()});
 }
 sd.onclick=send;inp.onkeydown=function(e){if(e.key==='Enter'){e.preventDefault();send()}};
 p.querySelector('.cl').onclick=function(){hist=[];save();ms.textContent='';add('assistant',TX.hi)};
 function close(){sfx('close');p.classList.add('out');setTimeout(function(){p.remove();open=false;sync()},240)}
 p.querySelector('.x').onclick=close;
 document.body.appendChild(p);
 setTimeout(function(){ms.scrollTop=ms.scrollHeight},50);
}
})();
