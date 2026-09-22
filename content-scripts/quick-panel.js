(function(){function e(e){return e}var t=e({matches:[`<all_urls>`],runAt:`document_idle`,main(){let e=window;if(e.__capturaQuickPanel)return;e.__capturaQuickPanel=!0;let t=`screenrec:settings`,n=`screenrec:quickPanelPos`,r=[{label:`🖥️ Penuh`,msg:{type:`SHOT_TAB`,mode:`full`}},{label:`📄 Full Page`,msg:{type:`SHOT_FULLPAGE`}},{label:`⬚ Area`,msg:{type:`SHOT_TAB`,mode:`area`}},{label:`✏️ Bebas`,msg:{type:`SHOT_TAB`,mode:`freeform`}},{label:`🖼️ Editor`,msg:{type:`OPEN_SHOT`}},{label:`📋 Paste`,msg:{type:`OPEN_SHOT_PASTE`}},{label:`🎥 Rekam`,msg:{type:`OPEN_RECORDER`}}],i=null,a=null,o=null,s=!1,c=!0,l=!1,u=0,d=100,f=34,p={x:0,y:0},m=0,h=null,g=!1,_=(e,t,n)=>Math.min(n,Math.max(t,e));function v(){if(d=_(d,50,300),f=Math.round(d/100*34),a&&(a.style.width=`${f}px`,a.style.height=`${f}px`,a.style.fontSize=`${Math.max(11,Math.round(d/100*15))}px`),o){let e=`${f+8}px`;o.style.left===`auto`?o.style.right=e:o.style.left=e}}let y=!1;function b(){a?.classList.toggle(`pulse`,!s)}function x(){a&&(a.classList.remove(`pop`),a.offsetWidth,a.classList.add(`pop`),window.setTimeout(()=>a?.classList.remove(`pop`),450))}function S(){if(!i)return;let e=c&&!l&&Date.now()>=u;i.style.display=e?`block`:`none`,e&&!y&&x(),y=e}function C(e,t){p.x=_(e,0,window.innerWidth-f-6),p.y=_(t,0,window.innerHeight-f-6),i&&(i.style.left=`${p.x}px`),i&&(i.style.top=`${p.y}px`)}function w(){if(!o)return;let e=`${f+8}px`;o.style.left=e,o.style.right=`auto`,o.style.top=`-4px`;let t=o.offsetWidth||158,n=o.offsetHeight||220;window.innerWidth-(p.x+f)<t+8&&(o.style.left=`auto`,o.style.right=e);let r=-4,i=window.innerHeight-8-n-p.y;i<-4&&(r=Math.max(4-p.y,i)),o.style.top=`${r}px`}function T(){s=!1,o?.classList.remove(`open`)}function E(e){T(),u=Date.now()+2500,m=Date.now()+800,S(),window.setTimeout(S,2600),chrome.runtime.sendMessage(e).catch(()=>{})}function D(){i=document.createElement(`div`),i.id=`captura-quick-panel`;let e=i.attachShadow({mode:`open`}),t=new CSSStyleSheet;t.replaceSync(`
/* Gaya elemen HOST wajib lewat selector :host — selector .host di dalam
   shadow stylesheet tidak pernah mengenai elemen host itu sendiri. */
:host {
  all: initial;
  position: fixed;
  z-index: 2147483646;
}
.launcher {
  width: 34px; height: 34px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  background: rgba(9,9,11,.78); color: #fff; font-size: 15px;
  border: 1px solid rgba(255,255,255,.16);
  box-shadow: 0 2px 10px rgba(0,0,0,.35);
  cursor: pointer; user-select: none; opacity: .8;
  transition: opacity .15s ease, transform .15s ease,
    width .18s ease, height .18s ease, font-size .18s ease;
}
.launcher:hover { opacity: 1; transform: scale(1.07); }
.launcher:active { transform: scale(.96); }
/* Denyut TERUS-MENERUS saat menu tertutup — penanda posisi panel; buka
   menunya dan denyut berhenti (tombol steady saat dipakai). */
.launcher.pulse { animation: captura-ping 1.6s ease-out infinite; }
/* Bounce sekali saat panel (kembali) tampil — mis. setelah capture */
.launcher.pop { animation: captura-pop .38s cubic-bezier(.34,1.56,.64,1) both; }
.launcher.pop.pulse {
  animation:
    captura-pop .38s cubic-bezier(.34,1.56,.64,1) both,
    captura-ping 1.6s ease-out infinite;
}
@keyframes captura-pop {
  0% { transform: scale(.35); opacity: 0; }
  60% { transform: scale(1.18); opacity: 1; }
  100% { transform: scale(1); opacity: .8; }
}
@keyframes captura-ping {
  0% { box-shadow: 0 0 0 0 rgba(168,85,247,.65); }
  100% { box-shadow: 0 0 0 16px rgba(168,85,247,0); }
}
.menu {
  position: absolute; left: 42px; top: -4px; display: none;
  flex-direction: column; gap: 2px; min-width: 158px;
  background: rgba(9,9,11,.96); border: 1px solid rgba(255,255,255,.12);
  border-radius: 10px; padding: 6px;
  box-shadow: 0 8px 28px rgba(0,0,0,.45);
}
.menu.open { display: flex; animation: captura-menu .18s ease-out both; }
@keyframes captura-menu {
  from { opacity: 0; transform: translateY(-5px); }
  to { opacity: 1; transform: translateY(0); }
}
.item {
  display: flex; align-items: center; gap: 8px;
  padding: 7px 10px; border-radius: 7px; white-space: nowrap;
  color: #e4e4e7; font: 12.5px/1.3 system-ui, sans-serif; cursor: pointer;
}
.item:hover { background: rgba(255,255,255,.1); }
`),e.adoptedStyleSheets=[t],a=document.createElement(`button`),a.className=`launcher`,a.title=`Captura — panel cepat (klik: menu · geser: pindah)`,a.textContent=`📸`,o=document.createElement(`div`),o.className=`menu`;for(let e of r){let t=document.createElement(`div`);t.className=`item`,t.textContent=e.label,t.addEventListener(`pointerup`,t=>{t.stopPropagation(),E(e.msg)}),o.appendChild(t)}let c=!1;({...p}),a.addEventListener(`pointerdown`,e=>{c=!0,e.clientX,e.clientY,{...p},h={sx:e.clientX,sy:e.clientY,ox:p.x,oy:p.y},g=!1}),a.addEventListener(`pointermove`,e=>{if(!c||!h)return;let t=e.clientX-h.sx,n=e.clientY-h.sy;!g&&Math.hypot(t,n)<4||(g=!0,T(),C(h.ox+t,h.oy+n))}),a.addEventListener(`pointerup`,e=>{if(c){if(c=!1,h=null,g){chrome.storage.local.set({[n]:{...p}}).catch(()=>{});return}s=!s,s&&w(),o?.classList.toggle(`open`,s),b()}}),e.appendChild(a),e.appendChild(o),(document.body??document.documentElement).appendChild(i)}(async()=>{try{let e=(await chrome.storage.local.get(n))[n];p=e&&typeof e.x==`number`?{x:e.x,y:e.y}:{x:window.innerWidth-56,y:Math.round(window.innerHeight*.35)}}catch{p={x:window.innerWidth-56,y:Math.round(window.innerHeight*.35)}}try{let e=(await chrome.storage.local.get(t))[t];c=e?.quickPanel!==!1,typeof e?.quickPanelSize==`number`&&(d=e.quickPanelSize)}catch{c=!0}try{l=!!(await chrome.storage.session?.get?.(`recording`))?.recording}catch{l=!1}D(),v(),C(p.x,p.y),S(),b(),chrome.storage.onChanged.addListener((e,n)=>{if(n===`local`&&e[t]){let n=e[t].newValue;c=n?.quickPanel!==!1,typeof n?.quickPanelSize==`number`&&(d=n.quickPanelSize),v(),C(p.x,p.y),s&&w(),x(),b(),S()}n===`session`&&e.recording&&(l=!!e.recording.newValue,S())})})(),window.addEventListener(`resize`,()=>{C(p.x,p.y),s&&w()});function O(){for(let e of[`pointerdown`,`pointermove`,`pointerup`,`pointercancel`,`mousedown`,`mouseup`,`touchstart`,`touchend`,`click`,`focusin`])window.addEventListener(e,t=>{if(!t.isTrusted)return;let n=t,r=n.composedPath?.()??[],o=!!i&&r.length>0&&r.includes(i);if(!o&&(!h||e!==`pointermove`&&e!==`pointerup`))return;n.preventDefault?.(),n.stopPropagation();let s=o?r[0]:a;if(s){if(e===`pointerdown`||e===`pointermove`||e===`pointerup`)s.dispatchEvent(new PointerEvent(e,{pointerId:n.pointerId,pointerType:n.pointerType,isPrimary:n.isPrimary,clientX:n.clientX,clientY:n.clientY,button:n.button,buttons:n.buttons,bubbles:!1,cancelable:!0}));else if(e===`click`){let e=t;s.dispatchEvent(new MouseEvent(`click`,{clientX:e.clientX,clientY:e.clientY,bubbles:!1,cancelable:!0}))}}},!0)}O();function k(){let e=[`pointerdown`,`pointermove`,`pointerup`,`pointercancel`,`mousedown`,`mouseup`,`mousemove`,`mouseover`,`mouseout`,`mouseenter`,`mouseleave`,`click`,`dblclick`,`contextmenu`,`touchstart`,`touchmove`,`touchend`,`keydown`,`keyup`,`focusin`,`focusout`],t=e=>{e.isTrusted&&(Date.now()>m||(e.preventDefault?.(),e.stopPropagation()))};for(let n of e)window.addEventListener(n,t,!0)}k()}}),n={debug:(...e)=>([...e],void 0),log:(...e)=>([...e],void 0),warn:(...e)=>([...e],void 0),error:(...e)=>([...e],void 0)},r=globalThis.browser?.runtime?.id?globalThis.browser:globalThis.chrome,i=class e extends Event{static EVENT_NAME=a(`wxt:locationchange`);constructor(t,n){super(e.EVENT_NAME,{}),this.newUrl=t,this.oldUrl=n}};function a(e){return`${r?.runtime?.id}:quick-panel:${e}`}var o=typeof globalThis.navigation?.addEventListener==`function`;function s(e){let t,n=!1;return{run(){n||(n=!0,t=new URL(location.href),o?globalThis.navigation.addEventListener(`navigate`,e=>{let n=new URL(e.destination.url);n.href!==t.href&&(window.dispatchEvent(new i(n,t)),t=n)},{signal:e.signal}):e.setInterval(()=>{let e=new URL(location.href);e.href!==t.href&&(window.dispatchEvent(new i(e,t)),t=e)},1e3))}}}var c=class e{static SCRIPT_STARTED_MESSAGE_TYPE=a(`wxt:content-script-started`);id;abortController;locationWatcher=s(this);constructor(e,t){this.contentScriptName=e,this.options=t,this.id=Math.random().toString(36).slice(2),this.abortController=new AbortController,this.stopOldScripts(),this.listenForNewerScripts()}get signal(){return this.abortController.signal}abort(e){return this.abortController.abort(e)}get isInvalid(){return r.runtime?.id??this.notifyInvalidated(),this.signal.aborted}get isValid(){return!this.isInvalid}onInvalidated(e){return this.signal.addEventListener(`abort`,e),()=>this.signal.removeEventListener(`abort`,e)}block(){return new Promise(()=>{})}setInterval(e,t){let n=setInterval(()=>{this.isValid&&e()},t);return this.onInvalidated(()=>clearInterval(n)),n}setTimeout(e,t){let n=setTimeout(()=>{this.isValid&&e()},t);return this.onInvalidated(()=>clearTimeout(n)),n}requestAnimationFrame(e){let t=requestAnimationFrame((...t)=>{this.isValid&&e(...t)});return this.onInvalidated(()=>cancelAnimationFrame(t)),t}requestIdleCallback(e,t){let n=requestIdleCallback((...t)=>{this.signal.aborted||e(...t)},t);return this.onInvalidated(()=>cancelIdleCallback(n)),n}addEventListener(e,t,n,r){t===`wxt:locationchange`&&this.isValid&&this.locationWatcher.run(),e.addEventListener?.(t.startsWith(`wxt:`)?a(t):t,n,{...r,signal:this.signal})}notifyInvalidated(){this.abort(`Content script context invalidated`),n.debug(`Content script "${this.contentScriptName}" context invalidated`)}stopOldScripts(){document.dispatchEvent(new CustomEvent(e.SCRIPT_STARTED_MESSAGE_TYPE,{detail:{contentScriptName:this.contentScriptName,messageId:this.id}})),this.options?.noScriptStartedPostMessage||window.postMessage({type:e.SCRIPT_STARTED_MESSAGE_TYPE,contentScriptName:this.contentScriptName,messageId:this.id},`*`)}verifyScriptStartedEvent(e){let t=e.detail?.contentScriptName===this.contentScriptName,n=e.detail?.messageId===this.id;return t&&!n}listenForNewerScripts(){let t=e=>{e instanceof CustomEvent&&this.verifyScriptStartedEvent(e)&&this.notifyInvalidated()};document.addEventListener(e.SCRIPT_STARTED_MESSAGE_TYPE,t),this.onInvalidated(()=>document.removeEventListener(e.SCRIPT_STARTED_MESSAGE_TYPE,t))}},l={debug:(...e)=>([...e],void 0),log:(...e)=>([...e],void 0),warn:(...e)=>([...e],void 0),error:(...e)=>([...e],void 0)};return(async()=>{try{let{main:e,...n}=t;return await e(new c(`quick-panel`,n))}catch(e){throw l.error(`The content script "quick-panel" crashed on startup!`,e),e}})()})();