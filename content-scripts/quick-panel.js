(function(){function e(e){return e}var t=e({matches:[`<all_urls>`],runAt:`document_idle`,main(e){let t=window;if(t.__capturaQuickPanel)return;t.__capturaQuickPanel=!0;let n=`screenrec:settings`,r=`screenrec:quickPanelPos`,i=[{label:`🖥️ Penuh`,msg:{type:`SHOT_TAB`,mode:`full`}},{label:`📄 Full Page`,msg:{type:`SHOT_FULLPAGE`}},{label:`⬚ Area`,msg:{type:`SHOT_TAB`,mode:`area`}},{label:`✏️ Bebas`,msg:{type:`SHOT_TAB`,mode:`freeform`}},{label:`🖼️ Editor`,msg:{type:`OPEN_SHOT`}},{label:`📋 Paste`,msg:{type:`OPEN_SHOT_PASTE`}},{label:`🎥 Rekam`,msg:{type:`OPEN_RECORDER`}}],a=``,o=[],s=!1,c=null,l=null,u=null,d=null,f=null,p=null,m=null,h=!1,g=!0,_=!1,v=0,y=100,b=34,x={x:0,y:0},S=0,C=null,w=!1,T=(e,t,n)=>Math.min(n,Math.max(t,e));function E(){if(y=T(y,50,300),b=Math.round(y/100*34),l&&(l.style.width=`${b}px`,l.style.height=`${b}px`,l.style.fontSize=`${Math.max(11,Math.round(y/100*15))}px`),u){let e=`${b+8}px`;u.style.left===`auto`?u.style.right=e:u.style.left=e}}let D=!1;function O(){l?.classList.toggle(`pulse`,!h)}function k(){l&&(l.classList.remove(`pop`),l.offsetWidth,l.classList.add(`pop`),window.setTimeout(()=>l?.classList.remove(`pop`),450))}function A(){if(!c)return;let e=g&&!_&&Date.now()>=v;c.style.display=e?`block`:`none`,e&&!D&&k(),D=e}function j(e,t){x.x=T(e,0,window.innerWidth-b-6),x.y=T(t,0,window.innerHeight-b-6),c&&(c.style.left=`${x.x}px`),c&&(c.style.top=`${x.y}px`)}function M(){if(!u)return;let e=`${b+8}px`;u.style.left=e,u.style.right=`auto`,u.style.top=`-4px`;let t=!1;u.classList.contains(`open`)||(t=!0,u.style.visibility=`hidden`,u.style.display=`flex`);let n=u.offsetWidth||158,r=u.offsetHeight||220;t&&(u.style.visibility=``,u.style.display=``),window.innerWidth-(x.x+b)<n+8&&(u.style.left=`auto`,u.style.right=e);let i=-4,a=window.innerHeight-8-r-x.y;a<-4&&(i=Math.max(4-x.y,a)),u.style.top=`${i}px`}function N(){h=!1,u?.classList.remove(`open`),s=!1,F()}function P(t){e.isInvalid||chrome.runtime.sendMessage({type:`SET_SAVE_GROUP`,group:t}).catch(()=>{})}function F(){if(!d||!f||!p||!m)return;if(f.textContent=a||`Tanpa kelompok`,f.title=a?`Kelompok simpan aktif: ${a} — klik untuk ganti`:`Tanpa kelompok — klik untuk memilih kelompok simpan`,p.textContent=s?`▾`:`▸`,d.classList.toggle(`open`,s),!s){m.replaceChildren(),m.classList.remove(`open`);return}m.classList.add(`open`);let e=document.createDocumentFragment(),t=[{g:``,label:`🚫 Tanpa kelompok`},...o.filter(e=>e&&e!==a).map(e=>({g:e,label:`📁 ${e}`}))];for(let n of t){let t=document.createElement(`div`);t.className=`item gopt`+(n.g===a?` active`:``),t.textContent=n.label,t.addEventListener(`pointerup`,e=>{e.stopPropagation(),P(n.g),a=n.g,n.g&&!o.includes(n.g)&&(o=[n.g,...o].slice(0,10)),F()}),e.appendChild(t)}let n=document.createElement(`div`);n.className=`gnew`;let r=document.createElement(`input`);r.placeholder=`grup baru + Enter…`,r.spellcheck=!1,r.addEventListener(`pointerup`,e=>{e.stopPropagation(),r.focus()}),r.addEventListener(`keydown`,e=>{if(e.stopPropagation(),e.key===`Enter`){let e=r.value.trim();e&&P(e),r.value=``}}),n.appendChild(r),e.appendChild(n),m.replaceChildren(e)}function I(t){if(e.isInvalid){R();return}N(),v=Date.now()+2500,S=Date.now()+800,A(),window.setTimeout(A,2600),chrome.runtime.sendMessage(t).catch(()=>{})}function L(){c=document.createElement(`div`),c.id=`captura-quick-panel`;let t=c.attachShadow({mode:`open`}),n=new CSSStyleSheet;n.replaceSync(`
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
/* Baris kelompok simpan + bagian pilihannya */
.group-item { color: #a1a1aa; }
.group-item .glabel {
  max-width: 118px; overflow: hidden; text-overflow: ellipsis;
  font-weight: 600;
}
.group-item .gchev { margin-left: auto; font-size: 9px; color: #71717a; }
.group-item.open { background: rgba(255,255,255,.06); color: #d4d4d8; }
.group-section {
  display: none; flex-direction: column; gap: 1px;
  padding: 2px 0 5px; margin: 0 0 3px;
  border-bottom: 1px solid rgba(255,255,255,.09);
}
.group-section.open { display: flex; }
.gopt { font-size: 12px; padding: 5px 10px 5px 14px; }
.gopt.active { color: #c4b5fd; }
.gnew { display: flex; gap: 4px; padding: 4px 8px 0 12px; }
.gnew input {
  flex: 1; min-width: 0; background: rgba(255,255,255,.06);
  border: 1px solid rgba(255,255,255,.14); border-radius: 6px;
  color: #e4e4e7; font: 12px system-ui, sans-serif; padding: 4px 7px;
  outline: none;
}
.gnew input::placeholder { color: #71717a; }
.gnew input:focus { border-color: #a855f7; }
`),t.adoptedStyleSheets=[n],l=document.createElement(`button`),l.className=`launcher`,l.title=`Captura — panel cepat (klik: menu · geser: pindah)`,l.textContent=`📸`,u=document.createElement(`div`),u.className=`menu`,d=document.createElement(`div`),d.className=`item group-item`,d.addEventListener(`pointerup`,e=>{e.stopPropagation(),s=!s,F(),M()});let a=document.createElement(`span`);a.textContent=`📁`,f=document.createElement(`span`),f.className=`glabel`,p=document.createElement(`span`),p.className=`gchev`,d.append(a,f,p),u.appendChild(d),m=document.createElement(`div`),m.className=`group-section`,u.appendChild(m),F();for(let e of i){let t=document.createElement(`div`);t.className=`item`,t.textContent=e.label,t.addEventListener(`pointerup`,t=>{t.stopPropagation(),I(e.msg)}),u.appendChild(t)}let o=!1;({...x}),l.addEventListener(`pointerdown`,e=>{o=!0,e.clientX,e.clientY,{...x},C={sx:e.clientX,sy:e.clientY,ox:x.x,oy:x.y},w=!1}),l.addEventListener(`pointermove`,e=>{if(!o||!C)return;let t=e.clientX-C.sx,n=e.clientY-C.sy;!w&&Math.hypot(t,n)<4||(w=!0,N(),j(C.ox+t,C.oy+n))}),l.addEventListener(`pointerup`,t=>{if(o){if(o=!1,C=null,w){if(e.isInvalid){R();return}chrome.storage.local.set({[r]:{...x}}).catch(()=>{});return}h=!h,h&&M(),u?.classList.toggle(`open`,h),O()}}),t.appendChild(l),t.appendChild(u),(document.body??document.documentElement).appendChild(c)}function R(){c?.remove(),c=null,l=null,u=null,d=null,f=null,p=null,m=null}e.onInvalidated(()=>{R(),delete t.__capturaQuickPanel}),(async()=>{try{let e=(await chrome.storage.local.get(r))[r];x=e&&typeof e.x==`number`?{x:e.x,y:e.y}:{x:window.innerWidth-56,y:Math.round(window.innerHeight*.35)}}catch{x={x:window.innerWidth-56,y:Math.round(window.innerHeight*.35)}}try{let e=(await chrome.storage.local.get(n))[n];g=e?.quickPanel!==!1,typeof e?.quickPanelSize==`number`&&(y=e.quickPanelSize),typeof e?.activeSaveGroup==`string`&&(a=e.activeSaveGroup),Array.isArray(e?.saveGroups)&&(o=e.saveGroups.filter(e=>typeof e==`string`&&e!==``))}catch{g=!0}try{_=!!(await chrome.storage.session?.get?.(`recording`))?.recording}catch{_=!1}if(e.isInvalid)return;L(),E(),j(x.x,x.y),A(),O();let t=(e,t)=>{if(t===`local`&&e[n]){let t=e[n].newValue;g=t?.quickPanel!==!1,typeof t?.quickPanelSize==`number`&&(y=t.quickPanelSize),typeof t?.activeSaveGroup==`string`&&(a=t.activeSaveGroup),Array.isArray(t?.saveGroups)&&(o=t.saveGroups.filter(e=>typeof e==`string`&&e!==``)),F(),E(),j(x.x,x.y),h&&M(),k(),O(),A()}t===`session`&&e.recording&&(_=!!e.recording.newValue,A())};chrome.storage.onChanged.addListener(t),e.onInvalidated(()=>{try{chrome.storage.onChanged.removeListener(t)}catch{}})})(),window.addEventListener(`resize`,()=>{j(x.x,x.y),h&&M()});function z(){for(let e of[`pointerdown`,`pointermove`,`pointerup`,`pointercancel`,`mousedown`,`mouseup`,`touchstart`,`touchend`,`click`,`focusin`])window.addEventListener(e,t=>{if(!t.isTrusted)return;let n=t,r=n.composedPath?.()??[],i=!!c&&r.length>0&&r.includes(c);if(!i&&(!C||e!==`pointermove`&&e!==`pointerup`))return;n.preventDefault?.(),n.stopPropagation();let a=i?r[0]:l;if(a){if(e===`pointerdown`||e===`pointermove`||e===`pointerup`)a.dispatchEvent(new PointerEvent(e,{pointerId:n.pointerId,pointerType:n.pointerType,isPrimary:n.isPrimary,clientX:n.clientX,clientY:n.clientY,button:n.button,buttons:n.buttons,bubbles:!1,cancelable:!0}));else if(e===`click`){let e=t;a.dispatchEvent(new MouseEvent(`click`,{clientX:e.clientX,clientY:e.clientY,bubbles:!1,cancelable:!0}))}}},!0)}z();function B(){let e=[`pointerdown`,`pointermove`,`pointerup`,`pointercancel`,`mousedown`,`mouseup`,`mousemove`,`mouseover`,`mouseout`,`mouseenter`,`mouseleave`,`click`,`dblclick`,`contextmenu`,`touchstart`,`touchmove`,`touchend`,`keydown`,`keyup`,`focusin`,`focusout`],t=e=>{e.isTrusted&&(Date.now()>S||(e.preventDefault?.(),e.stopPropagation()))};for(let n of e)window.addEventListener(n,t,!0)}B()}}),n={debug:(...e)=>([...e],void 0),log:(...e)=>([...e],void 0),warn:(...e)=>([...e],void 0),error:(...e)=>([...e],void 0)},r=globalThis.browser?.runtime?.id?globalThis.browser:globalThis.chrome,i=class e extends Event{static EVENT_NAME=a(`wxt:locationchange`);constructor(t,n){super(e.EVENT_NAME,{}),this.newUrl=t,this.oldUrl=n}};function a(e){return`${r?.runtime?.id}:quick-panel:${e}`}var o=typeof globalThis.navigation?.addEventListener==`function`;function s(e){let t,n=!1;return{run(){n||(n=!0,t=new URL(location.href),o?globalThis.navigation.addEventListener(`navigate`,e=>{let n=new URL(e.destination.url);n.href!==t.href&&(window.dispatchEvent(new i(n,t)),t=n)},{signal:e.signal}):e.setInterval(()=>{let e=new URL(location.href);e.href!==t.href&&(window.dispatchEvent(new i(e,t)),t=e)},1e3))}}}var c=class e{static SCRIPT_STARTED_MESSAGE_TYPE=a(`wxt:content-script-started`);id;abortController;locationWatcher=s(this);constructor(e,t){this.contentScriptName=e,this.options=t,this.id=Math.random().toString(36).slice(2),this.abortController=new AbortController,this.stopOldScripts(),this.listenForNewerScripts()}get signal(){return this.abortController.signal}abort(e){return this.abortController.abort(e)}get isInvalid(){return r.runtime?.id??this.notifyInvalidated(),this.signal.aborted}get isValid(){return!this.isInvalid}onInvalidated(e){return this.signal.addEventListener(`abort`,e),()=>this.signal.removeEventListener(`abort`,e)}block(){return new Promise(()=>{})}setInterval(e,t){let n=setInterval(()=>{this.isValid&&e()},t);return this.onInvalidated(()=>clearInterval(n)),n}setTimeout(e,t){let n=setTimeout(()=>{this.isValid&&e()},t);return this.onInvalidated(()=>clearTimeout(n)),n}requestAnimationFrame(e){let t=requestAnimationFrame((...t)=>{this.isValid&&e(...t)});return this.onInvalidated(()=>cancelAnimationFrame(t)),t}requestIdleCallback(e,t){let n=requestIdleCallback((...t)=>{this.signal.aborted||e(...t)},t);return this.onInvalidated(()=>cancelIdleCallback(n)),n}addEventListener(e,t,n,r){t===`wxt:locationchange`&&this.isValid&&this.locationWatcher.run(),e.addEventListener?.(t.startsWith(`wxt:`)?a(t):t,n,{...r,signal:this.signal})}notifyInvalidated(){this.abort(`Content script context invalidated`),n.debug(`Content script "${this.contentScriptName}" context invalidated`)}stopOldScripts(){document.dispatchEvent(new CustomEvent(e.SCRIPT_STARTED_MESSAGE_TYPE,{detail:{contentScriptName:this.contentScriptName,messageId:this.id}})),this.options?.noScriptStartedPostMessage||window.postMessage({type:e.SCRIPT_STARTED_MESSAGE_TYPE,contentScriptName:this.contentScriptName,messageId:this.id},`*`)}verifyScriptStartedEvent(e){let t=e.detail?.contentScriptName===this.contentScriptName,n=e.detail?.messageId===this.id;return t&&!n}listenForNewerScripts(){let t=e=>{e instanceof CustomEvent&&this.verifyScriptStartedEvent(e)&&this.notifyInvalidated()};document.addEventListener(e.SCRIPT_STARTED_MESSAGE_TYPE,t),this.onInvalidated(()=>document.removeEventListener(e.SCRIPT_STARTED_MESSAGE_TYPE,t))}},l={debug:(...e)=>([...e],void 0),log:(...e)=>([...e],void 0),warn:(...e)=>([...e],void 0),error:(...e)=>([...e],void 0)};return(async()=>{try{let{main:e,...n}=t;return await e(new c(`quick-panel`,n))}catch(e){throw l.error(`The content script "quick-panel" crashed on startup!`,e),e}})()})();