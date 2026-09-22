function e(e){let t=Math.floor(e/1e3),n=Math.floor(t/60),r=t%60;return`${String(n).padStart(2,`0`)}:${String(r).padStart(2,`0`)}`}function t(e){if(!Number.isFinite(e))return`--:--:--`;let t=new Date(e),n=e=>String(e).padStart(2,`0`);return`${n(t.getHours())}:${n(t.getMinutes())}:${n(t.getSeconds())}`}function n(e){return!e||e<=0?`0 B`:e<1024?`${e} B`:e<1048576?`${(e/1024).toFixed(1)} KB`:`${(e/1048576).toFixed(2)} MB`}function r(e,t){return e.length<=t?e:`${e.slice(0,Math.max(0,t-1))}…`}function i(e,t=120){let n=e.trim();if(!n)return``;if(n.startsWith(`data:`))return r(n,20);if(n.startsWith(`blob:`)||n===`about:blank`)return r(n,t);let i;try{i=new URL(n)}catch{return r(n,t)}let a=i.pathname||`/`,o=a.lastIndexOf(`/`,a.length-2),s=o===-1?a:a.substring(o+1),c=i.search?i.search.slice(1):``;if(s||c)return r(s+(c?`?${c}`:``),t);let l=a.substring(0,a.lastIndexOf(`/`));return l?r(`${l.substring(l.lastIndexOf(`/`)+1)}/`,t):i.host}var a=/(cookie|authorization|set-cookie|proxy-authorization)(\s*[:=]\s*)([^\n;"']+)/gi;function o(e){return String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`)}function s(e){return e.replace(a,(e,t,n)=>`${t}${n}•••`)}function c(e){return o(s(e))}function l(e,t){return`t+${(Math.max(0,e-t)/1e3).toFixed(2)} s`}function u(e){if(!Number.isFinite(e)||e<=0)return`—`;let t=Math.round(e/1e3),n=Math.floor(t/60),r=t%60;return n>0?`${n} m ${r} dtk`:`${r} dtk`}function d(e){return new Date(e).toLocaleString(`id-ID`,{hour12:!1})}function f(t){let{meta:r,events:i,markers:a,networkRows:f,consoleEntries:p,networkSummary:m}=t,h=u((r.endedAt??Date.now())-r.startedAt),g=r.mode===`debug`?`Full (video + network)`:`Tanpa Rekam (network saja)`,_=i.filter(e=>e.level===`warn`).length,v=i.filter(e=>e.level===`error`).length,y=`
    <h1>🐞 Captura — Laporan Debug Session</h1>
    <p class="meta">Digenerate ${o(d(Date.now()))} · versi extension
      ${o(r.version)} · mode
      <span class="badge mode-${o(r.mode)}">${o(g)}</span></p>
    <table class="info" style="margin-top:14px">
      <tr><td>Mulai sesi</td><td>${o(d(r.startedAt))}</td></tr>
      <tr><td>Selesai</td><td>${r.endedAt?o(d(r.endedAt)):`—`}</td></tr>
      <tr><td>Durasi</td><td>${o(h)}</td></tr>
      <tr><td>URL target</td><td class="url">${r.targetUrl?o(s(r.targetUrl)):`<span class="dim">mengikuti tab aktif</span>`}</td></tr>
      <tr><td>ID sesi</td><td class="mono url">${o(r.id)}</td></tr>
    </table>
    <div class="cards">
      <div class="card"><b>${i.length}</b><span>total event log</span></div>
      <div class="card"><b>${_}</b><span>event warn</span></div>
      <div class="card"><b>${v}</b><span>event error</span></div>
      <div class="card"><b>${a.length}</b><span>marker momen</span></div>
      <div class="card"><b>${m.totalRequests}</b><span>request network (${m.errorCount} gagal)</span></div>
      ${m.bodiesCaptured>0?`<div class="card"><b>${m.bodiesCaptured}</b><span>body isi respons direkam (potongan maks 8 KB)</span></div>`:``}
    </div>`,b=a.length?`<ul style="margin:0;padding-left:20px;font-size:12px">
        ${a.map((t,n)=>`<li style="padding:2px 0">📌 Marker #${n+1} —
                 <span class="mono">${o(l(t.at,r.startedAt))}</span>
                 <span class="dim">(${o(e(t.atMs))} sejak rekaman)</span></li>`).join(`
`)}
       </ul>`:`<p class="empty">Tidak ada marker momen pada sesi ini.</p>`,x=i.map(e=>`<tr>
        <td class="mono" style="white-space:nowrap">${o(l(e.ts,r.startedAt))}</td>
        <td style="white-space:nowrap"><span class="badge lv-${o(e.level)}">${o(e.level)}</span></td>
        <td class="mono dim" style="white-space:nowrap">${o(e.source||`?`)}</td>
        <td>${c(e.message)}${e.detail?`<details><summary>detail</summary><pre>${c(e.detail)}</pre></details>`:``}</td>
      </tr>`).join(`
`),S=i.length?`<table>
        <tr><th style="width:110px">Waktu</th><th style="width:64px">Level</th>
            <th style="width:90px">Sumber</th><th>Pesan</th></tr>
        ${x}
       </table>`:`<p class="empty">Tidak ada event log terekam pada sesi ini.</p>`,C=f.map((e,t)=>{let r=e.body==null?0:Math.max(1,Math.round(e.body.length/1024));return`<tr>
        <td class="dim mono">${t+1}</td>
        <td class="mono" style="white-space:nowrap">${o(e.method)}</td>
        <td class="mono" style="white-space:nowrap">${e.status===-1?`<span class="badge lv-error">gagal</span>`:e.status===0?`<span class="dim">…</span>`:o(e.status)}</td>
        <td>${o(e.resourceType)}</td>
        <td class="mono" style="white-space:nowrap">${o(n(e.transferSize))}</td>
        <td class="mono" style="white-space:nowrap">${e.duration==null?`<span class="dim">—</span>`:`${o(String(e.duration))} ms`}</td>
        <td class="url">${c(e.url)}${e.body==null?``:`<details><summary>lihat body (${r} KB)</summary><pre>${c(e.body)}${e.bodyTruncated?`
… dipotong`:``}</pre></details>`}${e.requestHeaders&&e.requestHeaders.length>0?`<details><summary>request headers (${e.requestHeaders.length})</summary><div>${e.requestHeaders.map(e=>`<p class="mono" style="margin:2px 0 0;word-break:break-all">${c(e.name)}: ${c(e.value)}</p>`).join(``)}</div></details>`:``}${e.postData==null?``:`<details><summary>payload</summary><pre>${c(e.postData)}${e.postDataTruncated?`
… dipotong`:``}</pre></details>`}</td>
      </tr>`}).join(`
`),w=`${m.networkTruncated?`<p class="note">⚠️ Hanya ${f.length} dari ${m.totalRequests} request
         yang ditampilkan — buffer capture dibatasi (ring buffer / cap seleksi) agar laporan
         tetap ringan.</p>`:``}${f.length?`<table>
          <tr><th style="width:36px">#</th><th>Method</th><th>Status</th>
              <th>Tipe</th><th>Ukuran</th><th>Durasi</th><th>URL</th></tr>
          ${C}
         </table>`:`<p class="empty">Tidak ada request network terekam pada sesi ini.</p>`}`,T=`${m.consoleTruncated?`<p class="note">⚠️ Hanya ${p.length} pesan console TERAKHIR yang ditampilkan
         (dari ${m.consoleTotal} total).</p>`:``}${p.length?p.map((e,t)=>`<details>
              <summary><span class="badge lv-${o(e.level)}">${o(e.level)}</span>
                <span class="dim mono">#${t+1}</span> ${c(e.text)}</summary>
              <div><pre>${c(e.text)}${e.url?`\n\n${c(e.url)}`:``}</pre></div>
            </details>`).join(`
`):`<p class="empty">Tidak ada pesan console terekam pada sesi ini.</p>`}`;return`<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Captura — Laporan Debug Session (${o(d(r.startedAt))})</title>
<style>
  :root { color-scheme: dark; }
  * { box-sizing: border-box; }
  body { margin: 0; background: #09090b; color: #e4e4e7;
         font: 14px/1.55 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; }
  .wrap { max-width: 1080px; margin: 0 auto; padding: 28px 18px 56px; }
  h1 { font-size: 20px; margin: 0 0 4px; color: #fafafa; }
  h2 { font-size: 15px; margin: 30px 0 10px; color: #fafafa;
       border-bottom: 1px solid #27272a; padding-bottom: 6px; }
  .meta { color: #a1a1aa; font-size: 12px; margin: 0; }
  table { width: 100%; border-collapse: collapse; font-size: 12px; }
  th, td { text-align: left; padding: 6px 8px; border-bottom: 1px solid #27272a;
           vertical-align: top; }
  th { color: #a1a1aa; font-weight: 600; background: #18181b; }
  .info td:first-child { color: #a1a1aa; width: 160px; }
  .cards { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 18px; }
  .card { flex: 1 1 120px; background: #18181b; border: 1px solid #27272a;
          border-radius: 10px; padding: 10px 14px; }
  .card b { display: block; font-size: 20px; color: #fafafa; }
  .card span { font-size: 11px; color: #a1a1aa; }
  .badge { display: inline-block; border-radius: 6px; padding: 1px 7px;
           font-size: 10px; font-weight: 700; text-transform: uppercase;
           letter-spacing: .03em; }
  .lv-info  { background: rgba(56,189,248,.15); color: #7dd3fc; }
  .lv-warn  { background: rgba(245,158,11,.15); color: #fcd34d; }
  .lv-error { background: rgba(239,68,68,.15); color: #fca5a5; }
  .lv-log, .lv-debug { background: rgba(161,161,170,.15); color: #d4d4d8; }
  .mode-full { background: rgba(245,158,11,.15); color: #fcd34d; }
  .mode-debug-lite { background: rgba(56,189,248,.15); color: #7dd3fc; }
  details { margin: 4px 0; border: 1px solid #27272a; border-radius: 8px;
            background: #111113; }
  summary { cursor: pointer; padding: 6px 10px; font-size: 12px;
            word-break: break-word; list-style-position: inside; }
  details > div, details > pre { padding: 0 10px 8px; }
  pre { white-space: pre-wrap; word-break: break-word; margin: 6px 0 0;
        color: #d4d4d8; font-size: 11px; font-family: ui-monospace, Menlo, Consolas, monospace; }
  .empty { color: #71717a; font-style: italic; font-size: 12px; }
  .mono { font-family: ui-monospace, Menlo, Consolas, monospace; }
  .url { color: #a1a1aa; word-break: break-all; }
  .dim { color: #71717a; }
  .note { font-size: 11px; color: #a1a1aa; background: #18181b;
          border: 1px solid #27272a; border-radius: 8px; padding: 8px 12px; margin: 10px 0; }
  footer { margin-top: 40px; padding-top: 12px; border-top: 1px solid #27272a;
           color: #71717a; font-size: 11px; }
</style>
</head>
<body>
<div class="wrap">
  ${y}

  <h2>📌 Marker Momen</h2>
  ${b}

  <h2>📝 Log Events (${i.length})</h2>
  ${S}

  <h2>🌐 Network (ringkas)</h2>
  ${w}

  <h2>🖥️ Console (${p.length})</h2>
  ${T}

  <footer>
    <p>${m.bodiesCaptured>0?`Isi respons direkam: ${m.bodiesCaptured} body (potongan maks 8 KB${m.bodiesSkipped?`, ${m.bodiesSkipped} dilewati karena budget habis atau respons terlalu besar`:``}).`:`Response body tidak direkam (fitur nonaktif atau tidak ada body teks).`}</p>
    ${m.requestMetaIncluded?`<p>Header & payload request disertakan: ${o(String(m.requestMetaRows??0))} baris — nilai cookie/authorization otomatis disensor, payload dipotong maks 8 KB per request.</p>`:``}
    <p>Data network lengkap (header, query string, marker untuk DevTools) tersedia via
       <b>Export HAR</b> di jendela Mode Debug — laporan ini hanya memuat ringkasan.
       Transferred total: ${o(n(m.transferred))} ·
       buffer terbuang: ${m.dropped} request ·
       console: ${m.consoleTotal} pesan (${m.consoleErrors} error).</p>
    <p>Digenerate otomatis oleh Captura Mode Debug — file ini berdiri sendiri (tanpa skrip).</p>
  </footer>
</div>
</body>
</html>`}export{e as a,t as i,i as n,n as r,f as t};