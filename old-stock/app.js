/* HALA · Old Stock Inward — shared code for the website (index.html) and the Cercle-console panel (bookmark).
   Generated from one source; edit with care. */
(function(){
'use strict';
const CSS_SITE = "\n:root{\n  color-scheme:dark;\n  --surface-1:#1a1a19; --plane:#0d0d0d; --surface-2:#222220; --surface-3:#2a2a28;\n  --ink:#ffffff; --ink-2:#c3c2b7; --ink-mute:#898781;\n  --border:rgba(255,255,255,.10);\n  --s1:#3987e5; --s3:#199e70;\n  --good:#0ca30c; --warn:#fab219; --crit:#d03b3b;\n  --r:10px; --rs:7px;\n  --sans:system-ui,-apple-system,\"Segoe UI\",sans-serif; --mono:ui-monospace,Consolas,monospace;\n}\nhtml[data-theme=\"light\"]{\n  color-scheme:light;\n  --surface-1:#fcfcfb; --plane:#f9f9f7; --surface-2:#f2f1ee; --surface-3:#e8e7e2;\n  --ink:#0b0b0b; --ink-2:#52514e; --ink-mute:#898781; --border:rgba(11,11,11,.10);\n  --s1:#2a78d6; --s3:#1baf7a;\n}\n*{margin:0;padding:0;box-sizing:border-box;font-family:var(--sans)}\nbody{background:var(--plane);color:var(--ink);font-size:14px;line-height:1.5;-webkit-font-smoothing:antialiased}\na{color:var(--s1)}\n.top{display:flex;align-items:center;gap:12px;padding:14px 24px;border-bottom:1px solid var(--border);background:var(--surface-1);position:sticky;top:0;z-index:5}\n.top h1{font-size:17px;font-weight:650}\n.top .sub{color:var(--ink-mute);font-size:12px}\n.sp{flex:1}\n.wrap{max-width:1240px;margin:0 auto;padding:20px 24px 60px;display:grid;grid-template-columns:330px 1fr;gap:18px}\n@media(max-width:950px){.wrap{grid-template-columns:1fr}}\n.card{background:var(--surface-1);border:1px solid var(--border);border-radius:var(--r);padding:16px}\n.card h2{font-size:13px;font-weight:650;text-transform:uppercase;letter-spacing:.05em;color:var(--ink-2);margin-bottom:10px;display:flex;align-items:center;gap:8px}\n.stack{display:flex;flex-direction:column;gap:18px}\nlabel{display:block;font-size:11px;font-weight:600;color:var(--ink-mute);margin:10px 0 4px;text-transform:uppercase;letter-spacing:.04em}\ninput,select,textarea{width:100%;background:var(--surface-2);color:var(--ink);border:1px solid var(--border);border-radius:var(--rs);padding:8px 10px;font-size:14px}\ninput:focus,select:focus,textarea:focus{outline:2px solid var(--s1);outline-offset:-1px}\ntextarea{height:110px;font-family:var(--mono);font-size:13px;resize:vertical}\n.row{display:flex;gap:10px}.row>*{flex:1}\n.btn{border:1px solid var(--border);background:var(--surface-3);color:var(--ink);border-radius:var(--rs);padding:8px 14px;font-weight:600;font-size:13px;cursor:pointer;white-space:nowrap}\n.btn:hover{filter:brightness(1.15)}\n.btn.p{background:var(--s3);border-color:transparent;color:#fff}\n.btn.arm{background:var(--warn);color:#111}\n.btn.sm{padding:4px 9px;font-size:12px}\n.btn:disabled{opacity:.45;cursor:default;filter:none}\n.btns{display:flex;gap:8px;margin-top:12px;flex-wrap:wrap}\n.pill{font-size:11px;padding:2px 8px;border-radius:999px;font-weight:600;text-transform:none;letter-spacing:0;white-space:nowrap}\n.pill.ok{background:rgba(12,163,12,.18);color:#5ad35a}.pill.no{background:rgba(208,59,59,.18);color:#f07a7a}.pill.wait{background:rgba(250,178,25,.18);color:#f6c55a}.pill.info{background:rgba(57,135,229,.18);color:#7fb2f0}\nhtml[data-theme=\"light\"] .pill.ok{color:#087a08} html[data-theme=\"light\"] .pill.no{color:#b02a2a} html[data-theme=\"light\"] .pill.wait{color:#8a5d00} html[data-theme=\"light\"] .pill.info{color:#1d5fae}\n.muted{color:var(--ink-mute);font-size:12px}\n.hide{display:none!important}\ntable{width:100%;border-collapse:collapse;margin-top:10px;font-size:13px}\nth,td{padding:6px 8px;border-bottom:1px solid var(--border);text-align:left;vertical-align:middle}\nth{color:var(--ink-mute);font-weight:600;font-size:11px;text-transform:uppercase;letter-spacing:.04em}\ntd.n,th.n{text-align:right;font-variant-numeric:tabular-nums}\n.err{color:#f07a7a;font-size:13px;margin-top:4px} html[data-theme=\"light\"] .err{color:#b02a2a}\n.log{margin-top:14px;background:var(--surface-2);border-radius:var(--rs);padding:10px 12px;font-family:var(--mono);font-size:12px;max-height:320px;overflow:auto;white-space:pre-wrap}\n.log .ok{color:#5ad35a}.log .bad{color:#f07a7a}.log .warn{color:#f6c55a}\nhtml[data-theme=\"light\"] .log .ok{color:#087a08} html[data-theme=\"light\"] .log .bad{color:#b02a2a} html[data-theme=\"light\"] .log .warn{color:#8a5d00}\n.steps{display:flex;gap:5px;flex-wrap:wrap;margin-top:12px}\n.steps span{font-size:11px;padding:3px 8px;border-radius:999px;background:var(--surface-3);color:var(--ink-mute)}\n.steps span.on{background:var(--s1);color:#fff}.steps span.done{background:var(--s3);color:#fff}.steps span.fail{background:var(--crit);color:#fff}.steps span.skip{opacity:.4}\n.who{font-size:13px;margin-top:4px}\ntable.rows td{padding:4px 4px}\ntable.rows input,table.rows select{padding:6px 8px}\ntable.rows input.n{text-align:right}\n.x{background:none;border:0;color:var(--ink-mute);font-size:18px;cursor:pointer;padding:0 6px}\n.x:hover{color:var(--crit)}\ntable.rows .bad{outline:2px solid var(--crit);outline-offset:-1px}\n.flow{font-size:12px;color:var(--ink-mute);margin:2px 0 8px}\n.flow b{color:var(--ink-2);font-weight:600}\n.mono{font-family:var(--mono);font-size:12px}\n";
const CSS_SHADOW = "\n:host{\n  color-scheme:dark;\n  --surface-1:#1a1a19; --plane:#0d0d0d; --surface-2:#222220; --surface-3:#2a2a28;\n  --ink:#ffffff; --ink-2:#c3c2b7; --ink-mute:#898781;\n  --border:rgba(255,255,255,.10);\n  --s1:#3987e5; --s3:#199e70;\n  --good:#0ca30c; --warn:#fab219; --crit:#d03b3b;\n  --r:10px; --rs:7px;\n  --sans:system-ui,-apple-system,\"Segoe UI\",sans-serif; --mono:ui-monospace,Consolas,monospace;\n}\n:host([data-theme=\"light\"]){\n  color-scheme:light;\n  --surface-1:#fcfcfb; --plane:#f9f9f7; --surface-2:#f2f1ee; --surface-3:#e8e7e2;\n  --ink:#0b0b0b; --ink-2:#52514e; --ink-mute:#898781; --border:rgba(11,11,11,.10);\n  --s1:#2a78d6; --s3:#1baf7a;\n}\n*{margin:0;padding:0;box-sizing:border-box;font-family:var(--sans)}\n.osi-body{min-height:100vh;background:var(--plane);color:var(--ink);font-size:14px;line-height:1.5;-webkit-font-smoothing:antialiased}\na{color:var(--s1)}\n.top{display:flex;align-items:center;gap:12px;padding:14px 24px;border-bottom:1px solid var(--border);background:var(--surface-1);position:sticky;top:0;z-index:5}\n.top h1{font-size:17px;font-weight:650}\n.top .sub{color:var(--ink-mute);font-size:12px}\n.sp{flex:1}\n.wrap{max-width:1240px;margin:0 auto;padding:20px 24px 60px;display:grid;grid-template-columns:330px 1fr;gap:18px}\n@media(max-width:950px){.wrap{grid-template-columns:1fr}}\n.card{background:var(--surface-1);border:1px solid var(--border);border-radius:var(--r);padding:16px}\n.card h2{font-size:13px;font-weight:650;text-transform:uppercase;letter-spacing:.05em;color:var(--ink-2);margin-bottom:10px;display:flex;align-items:center;gap:8px}\n.stack{display:flex;flex-direction:column;gap:18px}\nlabel{display:block;font-size:11px;font-weight:600;color:var(--ink-mute);margin:10px 0 4px;text-transform:uppercase;letter-spacing:.04em}\ninput,select,textarea{width:100%;background:var(--surface-2);color:var(--ink);border:1px solid var(--border);border-radius:var(--rs);padding:8px 10px;font-size:14px}\ninput:focus,select:focus,textarea:focus{outline:2px solid var(--s1);outline-offset:-1px}\ntextarea{height:110px;font-family:var(--mono);font-size:13px;resize:vertical}\n.row{display:flex;gap:10px}.row>*{flex:1}\n.btn{border:1px solid var(--border);background:var(--surface-3);color:var(--ink);border-radius:var(--rs);padding:8px 14px;font-weight:600;font-size:13px;cursor:pointer;white-space:nowrap}\n.btn:hover{filter:brightness(1.15)}\n.btn.p{background:var(--s3);border-color:transparent;color:#fff}\n.btn.arm{background:var(--warn);color:#111}\n.btn.sm{padding:4px 9px;font-size:12px}\n.btn:disabled{opacity:.45;cursor:default;filter:none}\n.btns{display:flex;gap:8px;margin-top:12px;flex-wrap:wrap}\n.pill{font-size:11px;padding:2px 8px;border-radius:999px;font-weight:600;text-transform:none;letter-spacing:0;white-space:nowrap}\n.pill.ok{background:rgba(12,163,12,.18);color:#5ad35a}.pill.no{background:rgba(208,59,59,.18);color:#f07a7a}.pill.wait{background:rgba(250,178,25,.18);color:#f6c55a}.pill.info{background:rgba(57,135,229,.18);color:#7fb2f0}\n:host([data-theme=\"light\"]) .pill.ok{color:#087a08} :host([data-theme=\"light\"]) .pill.no{color:#b02a2a} :host([data-theme=\"light\"]) .pill.wait{color:#8a5d00} :host([data-theme=\"light\"]) .pill.info{color:#1d5fae}\n.muted{color:var(--ink-mute);font-size:12px}\n.hide{display:none!important}\ntable{width:100%;border-collapse:collapse;margin-top:10px;font-size:13px}\nth,td{padding:6px 8px;border-bottom:1px solid var(--border);text-align:left;vertical-align:middle}\nth{color:var(--ink-mute);font-weight:600;font-size:11px;text-transform:uppercase;letter-spacing:.04em}\ntd.n,th.n{text-align:right;font-variant-numeric:tabular-nums}\n.err{color:#f07a7a;font-size:13px;margin-top:4px} :host([data-theme=\"light\"]) .err{color:#b02a2a}\n.log{margin-top:14px;background:var(--surface-2);border-radius:var(--rs);padding:10px 12px;font-family:var(--mono);font-size:12px;max-height:320px;overflow:auto;white-space:pre-wrap}\n.log .ok{color:#5ad35a}.log .bad{color:#f07a7a}.log .warn{color:#f6c55a}\n:host([data-theme=\"light\"]) .log .ok{color:#087a08} :host([data-theme=\"light\"]) .log .bad{color:#b02a2a} :host([data-theme=\"light\"]) .log .warn{color:#8a5d00}\n.steps{display:flex;gap:5px;flex-wrap:wrap;margin-top:12px}\n.steps span{font-size:11px;padding:3px 8px;border-radius:999px;background:var(--surface-3);color:var(--ink-mute)}\n.steps span.on{background:var(--s1);color:#fff}.steps span.done{background:var(--s3);color:#fff}.steps span.fail{background:var(--crit);color:#fff}.steps span.skip{opacity:.4}\n.who{font-size:13px;margin-top:4px}\ntable.rows td{padding:4px 4px}\ntable.rows input,table.rows select{padding:6px 8px}\ntable.rows input.n{text-align:right}\n.x{background:none;border:0;color:var(--ink-mute);font-size:18px;cursor:pointer;padding:0 6px}\n.x:hover{color:var(--crit)}\ntable.rows .bad{outline:2px solid var(--crit);outline-offset:-1px}\n.flow{font-size:12px;color:var(--ink-mute);margin:2px 0 8px}\n.flow b{color:var(--ink-2);font-weight:600}\n.mono{font-family:var(--mono);font-size:12px}\n";
const BODY = "\n<div class=\"top\">\n  <div><h1>\u26a1 Old Stock Inward</h1><div class=\"sub\">Old shelf stock into Cercle SCM through the full MR flow \u2014 with barcode labels and onward transfers</div></div>\n  <div class=\"sp\"></div>\n  <a class=\"muted\" href=\"../\">\u2190 SCM Command Centre</a>\n  <button class=\"btn\" id=\"themeBtn\" title=\"Theme\">\u25d0</button>\n</div>\n\n<div class=\"wrap\">\n  <!-- LEFT -->\n  <div class=\"stack\">\n    <div class=\"card\" id=\"cardServer\">\n      <h2>Server</h2>\n      <select id=\"env\">\n        <option value=\"https://test.cercleos.io/api/v1\">Test \u2014 test.cercleos.io</option>\n        <option value=\"https://app.cercleos.io/api/v1\">Production \u2014 app.cercleos.io (use the console bookmark)</option>\n        <option value=\"custom\">Custom API URL\u2026</option>\n      </select>\n      <input id=\"envCustom\" class=\"hide\" placeholder=\"https://\u2026/api/v1\" style=\"margin-top:8px\">\n    </div>\n\n    <div class=\"card\" id=\"cardAdmin\">\n      <h2>Console login <span class=\"pill no\" id=\"adminPill\">signed out</span></h2>\n      <div id=\"adminIn\" class=\"hide\"><div class=\"who\" id=\"adminWho\"></div><div class=\"btns\"><button class=\"btn\" id=\"adminOut\">Sign out</button></div></div>\n      <form id=\"aForm\">\n        <label>Email</label><input id=\"aEmail\" type=\"email\" autocomplete=\"username\" required>\n        <label>Password</label><input id=\"aPass\" type=\"password\" autocomplete=\"current-password\" required>\n        <div id=\"aOtpBox\" class=\"hide\"><label>OTP <span id=\"aHint\" class=\"muted\"></span></label><input id=\"aOtp\" inputmode=\"numeric\" autocomplete=\"one-time-code\"></div>\n        <div class=\"err\" id=\"aErr\"></div>\n        <div class=\"btns\"><button class=\"btn p\" id=\"aBtn\">Sign in</button></div>\n      </form>\n    </div>\n\n    <div class=\"card\">\n      <h2>Vendor portal login <span class=\"pill no\" id=\"vendorPill\">signed out</span></h2>\n      <div id=\"vendorIn\" class=\"hide\"><div class=\"who\" id=\"vendorWho\"></div><div class=\"btns\"><button class=\"btn\" id=\"vendorOut\">Sign out</button></div></div>\n      <form id=\"vForm\">\n        <div class=\"muted\">Sign in as the vendor that \"supplies\" old stock (OLD STOCK). Needed to acknowledge the PO and submit the invoice.</div>\n        <label>Email</label><input id=\"vEmail\" type=\"email\" autocomplete=\"username\" required>\n        <label>Password</label><input id=\"vPass\" type=\"password\" autocomplete=\"current-password\" required>\n        <div id=\"vOtpBox\" class=\"hide\"><label>OTP <span id=\"vHint\" class=\"muted\"></span></label><input id=\"vOtp\" inputmode=\"numeric\" autocomplete=\"one-time-code\"></div>\n        <div class=\"err\" id=\"vErr\"></div>\n        <div class=\"btns\"><button class=\"btn p\" id=\"vBtn\">Sign in</button></div>\n      </form>\n    </div>\n\n    <div class=\"card\" id=\"cardInstall\">\n      <h2>Use on production</h2>\n      <div class=\"muted\">Production only accepts calls from Cercle's own pages, so on production this tool runs <b>inside the Cercle console</b> from a bookmark. Drag this button to your bookmarks bar (Ctrl+Shift+B shows the bar):</div>\n      <div class=\"btns\"><a class=\"btn p\" id=\"bmLink\" href=\"#\" style=\"text-decoration:none\">\u26a1 Old Stock Inward</a></div>\n      <div class=\"muted\" style=\"margin-top:8px\">Then open <a href=\"https://console.cercleos.io/scm/\" target=\"_blank\" rel=\"noopener\">console.cercleos.io/scm</a> (signed in) and click the bookmark. It uses your console login; sign in to the vendor portal inside the panel. Also works on test-console.</div>\n    </div>\n\n    <div class=\"card\">\n      <h2>Runs</h2>\n      <div id=\"hist\" class=\"muted\">None yet.</div>\n    </div>\n  </div>\n\n  <!-- RIGHT -->\n  <div class=\"stack\">\n    <div class=\"card\">\n      <h2>New run</h2>\n      <div class=\"flow\"><b>MR per hub</b> \u2192 approve \u2192 route (procure) \u2192 <b>RFQ</b> \u2192 quote \u2192 <b>award + PO</b> \u2192 vendor ack \u2192 invoice \u2192 <b>GRN at Jeedimetla</b> \u2192 labels \u2192 <b>transfer to each hub</b></div>\n      <div class=\"row\">\n        <div><label>Vendor</label><select id=\"vendor\"><option>Sign in to load\u2026</option></select></div>\n        <div><label>GST %</label><input id=\"gst\" type=\"number\" value=\"18\" min=\"0\" max=\"28\"></div>\n        <div><label>Labels</label><select id=\"lbl\"><option value=\"unit\">One per piece</option><option value=\"one\">One per line (box)</option></select></div>\n      </div>\n      <label>Items \u2014 who needs what</label>\n      <table class=\"rows\"><thead><tr><th style=\"width:42%\">Item (type code or name)</th><th style=\"width:32%\">For hub</th><th class=\"n\" style=\"width:11%\">Qty</th><th class=\"n\" style=\"width:10%\">Rate</th><th></th></tr></thead><tbody id=\"rows\"></tbody></table>\n      <datalist id=\"itemList\"></datalist>\n      <div class=\"btns\" style=\"margin-top:8px\"><button class=\"btn\" id=\"addRow\" type=\"button\">+ Add item</button><button class=\"btn\" id=\"pasteToggle\" type=\"button\">Paste from Excel</button><button class=\"btn\" id=\"clearRows\" type=\"button\">Clear all</button></div>\n      <div id=\"pasteBox\" class=\"hide\">\n        <label>Paste: item code \u00b7 qty \u00b7 hub (hub optional \u2014 part of the name is enough)</label>\n        <textarea id=\"items\" placeholder=\"HM-CM-E-0011\t20\tGANDHI NAGAR&#10;HM-CM-M-0001\t150\tJEEDIMETLA\"></textarea>\n        <div class=\"btns\"><button class=\"btn p\" id=\"pasteAdd\" type=\"button\">Add pasted lines</button></div>\n      </div>\n      <div id=\"preview\"></div>\n      <div class=\"muted\" style=\"margin-top:8px\">Rate = random vendor rate under \u20b9100 per item. Goods are received at <b>HALA JEEDIMETLA</b> (mother hub); for other hubs an approved transfer is raised \u2014 dispatch &amp; receive are scanned on the handheld as usual.</div>\n      <div class=\"btns\"><button class=\"btn p\" id=\"run\" disabled>Run</button></div>\n      <div class=\"steps\" id=\"steps\"></div>\n      <div class=\"log\" id=\"log\">Sign in to both on the left to start.</div>\n      <div id=\"result\"></div>\n    </div>\n\n    <div class=\"card\">\n      <h2>Transfers waiting for scan <button class=\"btn sm\" id=\"refreshTr\" type=\"button\" style=\"margin-left:auto\">Refresh</button></h2>\n      <div id=\"trList\" class=\"muted\">Transfers raised by this page appear here with their live status.</div>\n    </div>\n\n    <div class=\"card\">\n      <h2>Reprint labels</h2>\n      <div class=\"row\">\n        <input id=\"ref\" placeholder=\"GRN-26-11-00012\">\n        <div style=\"flex:0 0 auto\"><button class=\"btn\" id=\"reprint\" type=\"button\">Reprint labels</button></div>\n      </div>\n    </div>\n  </div>\n</div>\n\n";
const BOOKMARKLET = "javascript:(function(){if(window.HalaOSI){HalaOSI.panel();return;}var s=document.createElement('script');s.src='https://kmohith1.github.io/hala-scm/old-stock/app.js?v='+Date.now();s.onload=function(){HalaOSI.panel()};s.onerror=function(){alert('Old Stock Inward could not load from GitHub.')};document.head.appendChild(s);})();";

function app(ROOT, THEME_EL, OPTS){
const PANEL = !!OPTS.panel;

/* ================= storage (tokens only; passwords never stored) ================= */
const K = 'hala_osi_';
const ADMIN_KEYS = PANEL ? {a_tok:'cercle_token', a_ref:'cercle_refresh', a_user:'cercle_user'} : {};
const skey = k => ADMIN_KEYS[k] || (K+k);
const S = { get:k=>localStorage.getItem(skey(k)), set:(k,v)=>v==null?localStorage.removeItem(skey(k)):localStorage.setItem(skey(k),v) };
const $ = id => ROOT.getElementById(id);
const esc = s => String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const Q = String.fromCharCode(63);
const enc = encodeURIComponent;
const jparse = s => { try{ return JSON.parse(s||'null'); }catch(e){ return null; } };
const sleep = ms => new Promise(r=>setTimeout(r,ms));

/* ================= theme ================= */
const applyTheme = t => THEME_EL.setAttribute('data-theme', t);
applyTheme(S.get('theme') || 'dark');
$('themeBtn').onclick = () => { const t = THEME_EL.getAttribute('data-theme')==='dark'?'light':'dark'; applyTheme(t); S.set('theme',t); };

/* ================= server ================= */
function base(){ if(PANEL) return OPTS.base; return $('env').value==='custom' ? $('envCustom').value.trim().replace(/\/+$/,'') : $('env').value; }
if(!PANEL) (function initEnv(){
  const saved = S.get('base');
  if(saved && ![...$('env').options].some(o=>o.value===saved)){ $('env').value='custom'; $('envCustom').value=saved; $('envCustom').classList.remove('hide'); }
  else if(saved) $('env').value = saved;
  $('env').onchange = () => { $('envCustom').classList.toggle('hide', $('env').value!=='custom'); onEnvChange(); };
  $('envCustom').onchange = onEnvChange;
})();
function onEnvChange(){ S.set('base', base()); ['a_tok','a_ref','a_user','v_tok','v_user'].forEach(k=>S.set(k,null)); M=null; refreshUI(); }

/* ================= API ================= */
async function rawFetch(method, path, body, tok){
  const h = {'Content-Type':'application/json'}; if(tok) h.Authorization = 'Bearer '+tok;
  try{ return await fetch(base()+path, {method, headers:h, body: body?JSON.stringify(body):undefined}); }
  catch(e){
    if(!PANEL && /app\.cercleos\.io/.test(base())) throw new Error('Production blocks calls from this website. Open the Cercle console (console.cercleos.io/scm) and click the ⚡ Old Stock Inward bookmark instead.');
    throw new Error('Cannot reach '+base()+' — check the server / your connection.');
  }
}
async function asJson(r, method, path){
  const t = await r.text(); let j; try{ j = JSON.parse(t); }catch(e){ j = {message:t}; }
  if(!r.ok || j.status===false){
    const msg = j.message || j.detail || (Array.isArray(j.errors)? j.errors.map(e=>e.message||e).join('; ') : '') || ('HTTP '+r.status);
    const e = new Error(msg+'  ['+method+' '+path.split(Q)[0]+']'); e.status = r.status; throw e;
  }
  return j.data !== undefined ? j.data : j;
}
async function refreshAdmin(){
  const ref = S.get('a_ref'); if(!ref) return false;
  const r = await rawFetch('POST','/auth/refresh-token',{refreshToken:ref});
  const j = await r.json().catch(()=>({}));
  const at = j && j.data && j.data.accessToken; if(!at) return false;
  S.set('a_tok', at); if(j.data.refreshToken) S.set('a_ref', j.data.refreshToken); return true;
}
async function api(method, path, body, who='admin', blob=false){
  const tok = S.get(who==='vendor'?'v_tok':'a_tok');
  if(!tok) throw new Error(who==='vendor'?'Vendor portal is not signed in (left panel).':'Console is not signed in (left panel).');
  let r = await rawFetch(method, path, body, tok);
  if(r.status===401){
    if(who==='admin' && await refreshAdmin()) r = await rawFetch(method, path, body, S.get('a_tok'));
    else { S.set(who==='vendor'?'v_tok':'a_tok', null); refreshUI(); throw new Error((who==='vendor'?'Vendor':'Console')+' session expired — sign in again on the left, then press Resume on the run.'); }
  }
  if(blob){ if(!r.ok) throw new Error(method+' '+path.split(Q)[0]+' → '+r.status+' '+(await r.text()).slice(0,200)); return r.blob(); }
  return asJson(r, method, path);
}

/* ================= logins (email + password → OTP) ================= */
function wireLogin(p, who){
  const st = {stage:'pw', challenge:null};
  $(p+'Form').onsubmit = async ev => {
    ev.preventDefault(); $(p+'Err').textContent=''; $(p+'Btn').disabled = true;
    const email = $(p+'Email').value.trim(), pass = $(p+'Pass').value;
    try{
      if(st.stage==='pw'){
        const path = who==='admin' ? '/auth/login' : '/vendor-auth/login';
        const d = await asJson(await rawFetch('POST', path, {email, password:pass}), 'POST', path);
        if(d && d.accessToken){ await finish(d); }
        else {
          st.stage='otp'; st.challenge = d && d.challengeToken;
          $(p+'OtpBox').classList.remove('hide'); $(p+'Hint').textContent = d && d.otpHint ? '— sent to '+d.otpHint : '';
          $(p+'Btn').textContent='Verify OTP'; $(p+'Otp').focus();
        }
      } else {
        const otp = $(p+'Otp').value.replace(/\D/g,''); if(!otp) throw new Error('Enter the OTP.');
        const path = who==='admin' ? '/auth/verify-otp' : '/vendor-auth/verify-otp';
        const body = who==='admin' ? {email, otp:Number(otp)} : {email, otp, challengeToken: st.challenge};
        const d = await asJson(await rawFetch('POST', path, body), 'POST', path);
        if(!d || !d.accessToken) throw new Error('OTP verification failed.');
        await finish(d);
      }
    }catch(e){ $(p+'Err').textContent = e.message.replace(/\s+\[.*\]$/,''); }
    $(p+'Btn').disabled = false;
  };
  async function finish(d){
    if(who==='admin'){
      S.set('a_tok', d.accessToken); if(d.refreshToken) S.set('a_ref', d.refreshToken);
      let me = d.user; try{ me = await api('GET','/me'); }catch(e){}
      S.set('a_user', JSON.stringify(me||{}));
    } else {
      S.set('v_tok', d.accessToken);
      let v = d.vendor; try{ const m = await api('GET','/vendor-auth/me',null,'vendor'); v = (m && m.vendor) || m || v; }catch(e){}
      S.set('v_user', JSON.stringify(v||{}));
    }
    st.stage='pw'; $(p+'Pass').value=''; $(p+'Otp').value=''; $(p+'OtpBox').classList.add('hide'); $(p+'Btn').textContent='Sign in';
    refreshUI();
  }
}
wireLogin('a','admin'); wireLogin('v','vendor');
$('adminOut').onclick = () => { ['a_tok','a_ref','a_user'].forEach(k=>S.set(k,null)); refreshUI(); };
$('vendorOut').onclick = () => { ['v_tok','v_user'].forEach(k=>S.set(k,null)); refreshUI(); };
const adminUser = () => jparse(S.get('a_user')) || {};
const vendorUser = () => jparse(S.get('v_user')) || {};
const role = () => adminUser().role || 'Ops+inventory';

/* ================= masters ================= */
let M = null, ITEMS = new Map(), HUBS = [], MOTHER = null;
async function loadMasters(){
  if(M || !S.get('a_tok')) return;
  try{
    M = await api('GET','/masters');
    ITEMS = new Map(M.items.map(i=>[String(i.itemCode).toUpperCase(), i]));
    if(!ITEMS.size) log('This server has NO items in its item master — nothing can be requested yet. Add items in Cercle (Items · Vendors · Hubs → Bulk upload) first.','bad');
    const active = M.hubs.filter(h=>h.status!=='INACTIVE');
    MOTHER = active.find(h=>/JEEDIMETLA/i.test(h.name) && h.hubType==='MOTHER_HUB') || active.find(h=>/JEEDIMETLA/i.test(h.name));
    if(!MOTHER){ log('HALA JEEDIMETLA not found in hubs on this server.','bad'); return; }
    const city = (MOTHER.location && MOTHER.location.city || '').toLowerCase();
    const mid = MOTHER.id||MOTHER.hubId;
    const kids = active.filter(h => h.parentId && String(h.parentId)===String(mid));
    const rest = kids.length ? kids : active.filter(h => h!==MOTHER && h.hubType!=='MOTHER_HUB' && (!city || String(h.location && h.location.city || '').toLowerCase()===city));
    HUBS = [MOTHER, ...rest.sort((a,b)=>a.name.localeCompare(b.name))];
    $('itemList').innerHTML = M.items.map(i=>`<option value="${esc(i.itemCode)} — ${esc(i.itemName)}">`).join('');
    $('vendor').innerHTML = M.vendors.map(v=>`<option value="${esc(v.vendorCode)}">${esc(v.vendorName)}</option>`).join('');
    const old = M.vendors.find(v=>/OLD\s*STOCK/i.test(v.vendorName)); $('vendor').value = (old && old.vendorCode) || $('vendor').value;
    if(!ROWS.length) ROWS.push(blankRow());
    renderRows();
    log(`Loaded ${ITEMS.size} items · ${HUBS.length} hubs (${MOTHER.name} + ${HUBS.length-1} child hubs: ${HUBS.slice(1).map(h=>h.name).join(', ')||'none'}) · ${M.vendors.length} vendors · server ${base().replace(/^https?:\/\//,'')}.`, ITEMS.size?'ok':'bad');
    refreshUI();
  }catch(e){ log('Could not load masters: '+e.message, 'bad'); M=null; }
}
$('vendor').onchange = () => refreshUI();
const hubId = h => h.id || h.hubId;
const hubById = id => HUBS.find(h=>hubId(h)===id) || (M && M.hubs.find(h=>hubId(h)===id));

function refreshUI(){
  const a = !!S.get('a_tok'), v = !!S.get('v_tok');
  $('adminPill').className = 'pill '+(a?'ok':'no'); $('adminPill').textContent = a?'signed in':'signed out';
  $('vendorPill').className = 'pill '+(v?'ok':'no'); $('vendorPill').textContent = v?'signed in':'signed out';
  $('adminIn').classList.toggle('hide',!a); $('aForm').classList.toggle('hide',a);
  $('vendorIn').classList.toggle('hide',!v); $('vForm').classList.toggle('hide',v);
  const au = adminUser(), vu = vendorUser();
  $('adminWho').innerHTML = a ? `<b>${esc(au.fullName||au.email||'')}</b> <span class="muted">${esc(au.roleName||au.role||'')}</span>` : '';
  let warn = '';
  if(v && vu.vendorCode && M && vu.vendorCode !== $('vendor').value) warn = `<div class="err">Signed in as a different vendor than the one selected.</div>`;
  $('vendorWho').innerHTML = v ? `<b>${esc(vu.vendorName||vu.email||'')}</b> <span class="muted">${esc(vu.vendorCode||'')}</span>${warn}` : '';
  if(!BUSY) $('run').disabled = !(a && v && M);
  if(a) loadMasters();
}

/* ================= item rows ================= */
let ROWS = [];
const RATES = {};
const rndRate = () => 1 + Math.floor(Math.random()*99);
const rateFor = code => RATES[code] || (RATES[code] = rndRate());
const blankRow = () => ({code:'', hub: ROWS.length ? ROWS[ROWS.length-1].hub : (MOTHER?hubId(MOTHER):''), qty:''});
function codeOf(txt){
  const raw = String(txt||'').trim(); if(!raw) return '';
  const c = raw.split(/\s+—\s+|\s+-\s+/)[0].trim().toUpperCase();
  if(ITEMS.has(c)) return c;
  const low = raw.toLowerCase();
  const byName = [...ITEMS.values()].filter(i=>String(i.itemName).toLowerCase()===low);
  return byName.length===1 ? String(byName[0].itemCode).toUpperCase() : c;
}
function hubOf(txt){
  const t = String(txt||'').trim().toLowerCase(); if(!t) return '';
  const exact = HUBS.find(h=>h.name.toLowerCase()===t); if(exact) return hubId(exact);
  const part = HUBS.filter(h=>h.name.toLowerCase().includes(t)); return part.length===1 ? hubId(part[0]) : '?'+txt;
}
const hubOptions = sel => HUBS.map(h=>`<option value="${esc(hubId(h))}"${hubId(h)===sel?' selected':''}>${esc(h.name)}${h===MOTHER?' (mother — stays here)':''}</option>`).join('');
function addRow(){ ROWS.push(blankRow()); renderRows(); const ins=$('rows').querySelectorAll('input.it'); if(ins.length) ins[ins.length-1].focus(); }
function renderRows(){
  $('rows').innerHTML = ROWS.map((r,i)=>{
    const it = ITEMS.get(r.code), shown = it ? `${it.itemCode} — ${it.itemName}` : r.code;
    const badHub = r.hub && !hubById(r.hub);
    const qbad = r.qty!=='' && !(Number(r.qty)>0 && Number.isInteger(Number(r.qty)));
    return `<tr data-i="${i}">
      <td><input class="it${r.code&&!it?' bad':''}" list="itemList" value="${esc(shown)}" placeholder="e.g. HORN or HM-CM-E-0011"></td>
      <td><select class="hb${badHub||!r.hub?' bad':''}"><option value="">Pick hub…</option>${hubOptions(r.hub)}</select></td>
      <td><input class="q n${qbad?' bad':''}" type="number" min="1" step="1" value="${esc(r.qty)}" placeholder="0"></td>
      <td class="n">${it?'₹'+rateFor(it.itemCode):'—'}</td>
      <td><button class="x" type="button" title="Remove">×</button></td></tr>`;
  }).join('');
  $('rows').querySelectorAll('tr').forEach(tr=>{
    const i = +tr.dataset.i, itIn = tr.querySelector('input.it'), qIn = tr.querySelector('input.q'), hb = tr.querySelector('select.hb');
    itIn.onchange = () => { ROWS[i].code = codeOf(itIn.value); renderRows(); };
    hb.onchange = () => { ROWS[i].hub = hb.value; renderRows(); };
    qIn.oninput = () => { ROWS[i].qty = qIn.value; preview(); disarm(); };
    qIn.onchange = () => renderRows();
    qIn.onkeydown = e => { if(e.key==='Enter'){ e.preventDefault(); ROWS[i].qty = qIn.value; addRow(); } };
    tr.querySelector('.x').onclick = () => { ROWS.splice(i,1); if(!ROWS.length) ROWS.push(blankRow()); renderRows(); };
  });
  preview(); disarm();
}
$('addRow').onclick = addRow;
$('clearRows').onclick = () => { ROWS=[]; ROWS.push(blankRow()); renderRows(); };
$('pasteToggle').onclick = () => { $('pasteBox').classList.toggle('hide'); if(!$('pasteBox').classList.contains('hide')) $('items').focus(); };
$('pasteAdd').onclick = () => {
  ROWS = ROWS.filter(r=>r.code||r.qty);
  $('items').value.split(/\r?\n/).map(l=>l.trim()).filter(Boolean).forEach((l,n)=>{
    const c = l.split('\t').length>1 ? l.split('\t') : l.split(/,|;/);
    const cells = c.map(s=>s.trim());
    if(n===0 && /item|code/i.test(cells[0])) return;
    const hubTxt = cells.slice(2).join(' ').trim();
    ROWS.push({code:codeOf(cells[0]), qty:String(cells[1]||''), hub: hubTxt ? hubOf(hubTxt) : (MOTHER?hubId(MOTHER):'')});
  });
  if(!ROWS.length) ROWS.push(blankRow());
  $('items').value=''; $('pasteBox').classList.add('hide'); renderRows();
};

/* groups = one MR per hub; lines merged by item */
function parse(){
  const groups = new Map(), errs = [];
  ROWS.forEach((r,n)=>{
    if(!r.code && r.qty==='') return;
    const it = ITEMS.get(r.code), qty = Number(r.qty), hub = hubById(r.hub);
    if(!it) return errs.push(`Row ${n+1}: pick an item from the list`);
    if(!hub) return errs.push(`Row ${n+1}: pick the hub for ${it.itemName}`);
    if(!(qty>0) || !Number.isInteger(qty)) return errs.push(`Row ${n+1}: enter a whole quantity for ${it.itemName}`);
    const id = hubId(hub);
    if(!groups.has(id)) groups.set(id, {hubId:id, hubName:hub.name, lines:[]});
    const g = groups.get(id), ex = g.lines.find(l=>l.itemCode===it.itemCode);
    if(ex) ex.quantity += qty; else g.lines.push({itemCode:it.itemCode, name:it.itemName, quantity:qty});
  });
  return {groups:[...groups.values()], errs};
}
function preview(){
  if(!M){ $('preview').innerHTML=''; return {groups:[],errs:['Sign in first']}; }
  const {groups, errs} = parse();
  const pcs = groups.reduce((s,g)=>s+g.lines.reduce((a,l)=>a+l.quantity,0),0);
  const val = groups.reduce((s,g)=>s+g.lines.reduce((a,l)=>a+l.quantity*rateFor(l.itemCode),0),0);
  $('preview').innerHTML = (groups.length ? `<div class="muted" style="margin-top:8px"><b style="color:var(--ink)">${groups.length} MR(s) · ${pcs} pcs</b> · ${groups.map(g=>esc(g.hubName)+' '+g.lines.reduce((a,l)=>a+l.quantity,0)).join(' · ')} · vendor value ₹${val.toLocaleString('en-IN')} + GST</div>` : '')
    + errs.map(e=>`<div class="err">${esc(e)}</div>`).join('');
  return {groups, errs};
}

/* ================= log + steps ================= */
const STEPS = [['mr','MRs'],['ap','Approve'],['rt','Route'],['rfq','RFQ'],['qt','Quote'],['aw','Award + PO'],['ack','Vendor ack'],['inv','Invoice'],['grn','GRN'],['lbl','Labels'],['trf','Transfers']];
$('steps').innerHTML = STEPS.map(([k,t])=>`<span data-s="${k}">${t}</span>`).join('');
function step(s, state){ const e=ROOT.querySelector(`#steps [data-s="${s}"]`); if(e) e.className=state||''; }
function resetSteps(){ ROOT.querySelectorAll('#steps span').forEach(e=>e.className=''); }
function log(m, cls){
  const box=$('log'); if(box.dataset.fresh!=='0'){ box.textContent=''; box.dataset.fresh='0'; }
  const d=document.createElement('div'); if(cls) d.className=cls; d.textContent = new Date().toLocaleTimeString('en-IN',{hour12:false})+'  '+m; box.appendChild(d); box.scrollTop=1e9;
}

/* ================= placeholder invoice PDF ================= */
function notePdfBase64(lines){
  const clean = s => String(s).replace(/[()\\]/g,'').replace(/[^\x20-\x7E]/g,'');
  let y=800, txt='';
  lines.forEach((l,i)=>{ txt += `BT /F1 ${i?10:14} Tf 50 ${y} Td (${clean(l)}) Tj ET\n`; y -= i?14:24; });
  const objs=['<< /Type /Catalog /Pages 2 0 R >>','<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>', `<< /Length ${txt.length} >>\nstream\n${txt}endstream`];
  let pdf='%PDF-1.4\n'; const off=[];
  objs.forEach((o,i)=>{ off.push(pdf.length); pdf += `${i+1} 0 obj\n${o}\nendobj\n`; });
  const x=pdf.length;
  pdf += `xref\n0 ${objs.length+1}\n0000000000 65535 f \n` + off.map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('') + `trailer\n<< /Size ${objs.length+1} /Root 1 0 R >>\nstartxref\n${x}\n%%EOF`;
  return btoa(pdf);
}

/* ================= runs (saved after every step, so any run can resume) ================= */
const getRuns = () => jparse(S.get('runs')) || [];
function saveRun(R){ const rs = getRuns().filter(x=>x.id!==R.id); rs.unshift(R); S.set('runs', JSON.stringify(rs.slice(0,25))); renderHist(); renderTransfers(); }
const sumProcure = R => {
  const tot = {};
  R.groups.forEach(g=>{ if(g.skip || !g.route) return; Object.entries(g.route.procure||{}).forEach(([c,q])=>{ if(q>0) tot[c]=(tot[c]||0)+q; }); });
  return tot;
};

async function findMrId(no){
  try{ const d = await api('GET',`/material-requests/${enc(no)}`); if(d && d.id) return d.id; }catch(e){}
  const list = await api('GET','/material-requests');
  const arr = Array.isArray(list) ? list : (list.items||list.rows||[]);
  const m = arr.find(x=>x.requestNumber===no); if(!m) throw new Error('Created '+no+' but could not find it in the MR list.');
  return m.id;
}

async function runFlow(R){
  const JEE = R.motherId;
  const v = vendorUser();
  if(!S.get('v_tok')) throw new Error('Vendor portal is not signed in (left panel).');
  if(v.vendorCode && v.vendorCode!==R.vendorCode) throw new Error(`Vendor portal is signed in as ${v.vendorName||v.vendorCode}, but this run uses ${R.vendorName}.`);

  /* 1 · MRs */
  step('mr','on');
  for(const g of R.groups){
    if(g.mr) continue;
    const d = await api('POST','/material-requests',{hubId:g.hubId, requestType:'REGULAR_REPLENISHMENT', priority:'LOW', lines:g.lines.map(l=>({itemCode:l.itemCode, quantity:l.quantity}))});
    g.mr = {no:d.requestNumber}; g.mr.id = await findMrId(d.requestNumber); saveRun(R);
    log(`✓ ${g.mr.no} raised for ${g.hubName}`,'ok');
  }
  step('mr','done');

  /* 2 · approve */
  step('ap','on');
  for(const g of R.groups){
    if(g.approved) continue;
    try{ await api('POST',`/material-requests/${g.mr.id}/approve`,{actorRole:role()}); log(`✓ ${g.mr.no} approved`,'ok'); }
    catch(e){ if(!/only PENDING_APPROVAL/i.test(e.message)) throw e; log(`· ${g.mr.no} already approved`); }
    g.approved = true; saveRun(R);
  }
  step('ap','done');

  /* 3 · route */
  step('rt','on');
  for(const g of R.groups){
    if(g.route || g.skip) continue;
    const pv = await api('GET',`/material-requests/${g.mr.id}/route-preview`);
    if(pv.motherHubId && pv.motherHubId!==JEE){
      g.skip = `mother hub is ${pv.motherHubName}, not ${R.motherName}`; saveRun(R);
      log(`⚠ ${g.mr.no} (${g.hubName}) skipped — ${g.skip}. It stays APPROVED; reject it in Cercle if not needed.`,'warn'); continue;
    }
    const d = await api('POST',`/material-requests/${g.mr.id}/route`,{actorRole:role()});
    g.route = {route:d.route, status:d.mrStatus||d.resultingStatus, procure:d.procureLines||{}, transfer:d.transferNumber||null};
    saveRun(R);
    const pq = Object.values(g.route.procure).reduce((a,b)=>a+b,0);
    log(`✓ ${g.mr.no} routed: ${g.route.route}${pq?` · procure ${pq} pcs`:''}${g.route.transfer?` · transfer ${g.route.transfer} (Jeedimetla already had stock)`:''}`,'ok');
  }
  step('rt','done');

  const tot = sumProcure(R);
  const procMrs = R.groups.filter(g=>!g.skip && g.route && Object.values(g.route.procure||{}).some(q=>q>0));
  if(!procMrs.length){
    ['rfq','qt','aw','ack','inv','grn','lbl'].forEach(s=>step(s,'skip'));
    log('Nothing needs buying — Jeedimetla already holds this stock in the system.','warn');
  } else {
    /* 4 · RFQ */
    step('rfq','on');
    if(!R.rfq){
      const due = new Date(Date.now()+86400000).toISOString().slice(0,10);
      const d = await api('POST','/rfqs',{requestNumbers:procMrs.map(g=>g.mr.no), vendorCodes:[R.vendorCode], responseDueDate:due, includePlanningQty:false});
      R.rfq = d.rfqNumber; saveRun(R); log(`✓ ${R.rfq} sent to ${R.vendorName}`,'ok');
    }
    step('rfq','done');

    /* 5 · quote */
    step('qt','on');
    if(!R.quote){
      const d = await api('POST','/quotations',{rfqNumber:R.rfq, vendorCode:R.vendorCode, deliveryTatDays:1,
        lines:Object.keys(tot).map(c=>({itemCode:c, unitPrice:R.rates[c]||rndRate(), gstRate:R.gst}))});
      R.quote = d.quotationNumber; saveRun(R); log(`✓ Quote ${R.quote} recorded · ₹${d.totalValue}`,'ok');
    }
    step('qt','done');

    /* 6 · compare + award (creates PO and auto-approves it) */
    step('aw','on');
    if(!R.po){
      if(!R.awr){ const c = await api('POST',`/rfqs/${enc(R.rfq)}/compare`,{}); R.awr = c.recommendationNumber; saveRun(R); log(`✓ Compared · ${R.awr}`,'ok'); }
      const a = await api('POST',`/recommendations/${enc(R.awr)}/approve`,{actorRole:role()});
      R.po = a.poNumber; saveRun(R);
      if(a.poStatus && a.poStatus!=='APPROVED'){ await api('POST',`/purchase-orders/${enc(R.po)}/approve`,{actorRole:role()}); }
      log(`✓ Award approved → ${R.po} (approved)`,'ok');
    }
    step('aw','done');

    /* 7 · vendor ack */
    step('ack','on');
    if(!R.ack){
      try{ await api('POST',`/vendor-portal/purchase-orders/${enc(R.po)}/acknowledge`,{},'vendor'); log(`✓ Vendor acknowledged ${R.po}`,'ok'); }
      catch(e){ if(!/already|acknowledg/i.test(e.message)) throw e; log('· Already acknowledged'); }
      R.ack = true; saveRun(R);
    }
    step('ack','done');

    /* 8 · invoice */
    step('inv','on');
    if(!R.inv){
      const pdf = notePdfBase64(['Old stock opening - no purchase', 'PO '+R.po+'  RFQ '+R.rfq, 'Delivered to '+R.motherName,
        'MRs: '+procMrs.map(g=>g.mr.no+' ('+g.hubName+')').join(', '), 'Created by Old Stock Inward on '+new Date().toLocaleString('en-IN'),
        ...Object.entries(tot).map(([c,q])=>`${c}  x ${q}`)]);
      try{
        const d = await api('POST',`/vendor-portal/purchase-orders/${enc(R.po)}/invoices`,
          {vendorInvoiceRef:'OLDSTOCK-'+R.po, invoicePdf:pdf, invoicePdfName:'old-stock-'+R.po+'.pdf', lines:Object.entries(tot).map(([c,q])=>({itemCode:c, quantity:q}))}, 'vendor');
        R.inv = d.invoiceNumber; log(`✓ Invoice ${R.inv} submitted`,'ok');
      }catch(e){ if(!/exceed|already|nothing|open quantity/i.test(e.message)) throw e; R.inv = 'existing'; log('· Invoice already submitted'); }
      saveRun(R);
    }
    step('inv','done');

    /* 9 · GRN at Jeedimetla */
    step('grn','on');
    if(!R.grn){
      const perUnit = R.lbl==='unit';
      const g = await api('POST','/grns',{poNumber:R.po, lines:Object.entries(tot).map(([c,q])=>({itemCode:c, receivedQuantity:q, acceptedQuantity:q,
        damagedQuantity:0, qualityRejectedQuantity:0, shortageQuantity:0, packageCount: perUnit?q:1}))});
      R.grn = g.grnNumber; saveRun(R);
      log(`✓ ${R.grn} posted at ${R.motherName} · ${g.labelsCreated} label(s) · ${g.receiptStatus}`,'ok');
    }
    step('grn','done');

    /* 10 · labels */
    step('lbl','on');
    if(!R.labels){ await labels(R.grn); R.labels = true; saveRun(R); }
    step('lbl','done');
  }

  /* 11 · transfers to child hubs */
  step('trf','on');
  for(const g of R.groups){
    if(g.skip || !g.route || g.hubId===JEE || g.transfer) continue;
    const lines = Object.entries(g.route.procure||{}).filter(([,q])=>q>0).map(([c,q])=>({itemCode:c, quantity:q}));
    if(!lines.length) continue;
    const d = await api('POST','/transfers',{fromHubId:JEE, toHubId:g.hubId, purpose:'REPLENISH', lines});
    g.transfer = {no:d.transferNumber, status:d.status}; saveRun(R);
    if(d.status && !/APPROVED|DISPATCHED|RECEIVED/.test(d.status)){
      await api('POST',`/transfers/${enc(d.transferNumber)}/approve`,{actorRole:role()}); g.transfer.status='APPROVED'; saveRun(R);
    }
    log(`✓ ${g.transfer.no} ${R.motherName} → ${g.hubName} · ${lines.reduce((a,l)=>a+l.quantity,0)} pcs · ${g.transfer.status}`,'ok');
  }
  step('trf','done');
  R.done = true; R.err = null; saveRun(R);
  log('DONE — dispatch & receive the transfers by scanning on the handheld.','ok');
}

/* ================= labels ================= */
let pdfLib;
async function labels(grn){
  const meta = await api('GET',`/grns/${enc(grn)}/labels/print-meta`);
  const n = meta.mode==='SYNC' ? 1 : (meta.chunkCount||1);
  log(`Fetching ${meta.labelsCreated} label(s)${n>1?` in ${n} parts`:''}…`);
  const blobs=[];
  for(let c=1;c<=n;c++){ blobs.push(await api('GET',`/grns/${enc(grn)}/labels/pdf`+(n>1?`${Q}chunk=${c}`:''),null,'admin',true)); if(n>1) log(`  part ${c}/${n}`); }
  let out = blobs[0];
  if(blobs.length>1){
    pdfLib = pdfLib || await import('https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/+esm');
    const merged = await pdfLib.PDFDocument.create();
    for(const b of blobs){ const d = await pdfLib.PDFDocument.load(await b.arrayBuffer()); (await merged.copyPages(d, d.getPageIndices())).forEach(p=>merged.addPage(p)); }
    out = new Blob([await merged.save()],{type:'application/pdf'}); log('✓ Merged into one PDF','ok');
  }
  const url = URL.createObjectURL(out);
  const a = document.createElement('a'); a.href=url; a.download=`${grn}-labels.pdf`; document.body.appendChild(a); a.click(); a.remove();
  window.open(url,'_blank');
  log(`✓ ${grn}-labels.pdf downloaded and opened for printing`,'ok');
}

/* ================= run / resume ================= */
let BUSY = false;
function busy(b){ BUSY=b; $('run').disabled = b || !(S.get('a_tok')&&S.get('v_tok')&&M); $('reprint').disabled=b; ROOT.querySelectorAll('#hist button').forEach(x=>x.disabled=b); }
function disarm(){ $('run').dataset.armed=''; $('run').textContent='Run'; $('run').classList.remove('arm'); }

async function execute(R){
  busy(true); resetSteps(); $('result').innerHTML='';
  try{ await runFlow(R); }
  catch(e){
    const cur = ROOT.querySelector('#steps span.on'); if(cur) cur.className='fail';
    R.err = e.message; saveRun(R);
    log('✗ '+e.message,'bad');
    log('Nothing is lost — everything done so far is saved. Fix the issue, then press Resume on this run (Runs, left).','warn');
  }
  showResult(R); busy(false);
}
$('run').onclick = async () => {
  const {groups, errs} = preview();
  if(errs.length || !groups.length){ log(errs.length?'Fix the errors under the table first.':'Add at least one item.','bad'); return; }
  const pcs = groups.reduce((s,g)=>s+g.lines.reduce((a,l)=>a+l.quantity,0),0);
  const sig = JSON.stringify([groups, $('vendor').value, $('gst').value, $('lbl').value]);
  if($('run').dataset.armed!==sig){
    $('run').dataset.armed=sig; $('run').textContent=`Confirm: ${groups.length} MR(s), ${pcs} pcs`; $('run').classList.add('arm');
    log(`Check the rows, then press again. This raises ${groups.length} MR(s), buys from ${$('vendor').selectedOptions[0].text}, receives ${pcs} pcs at ${MOTHER.name} and raises transfers to the other hubs.`);
    return;
  }
  disarm();
  const rates = {}; groups.forEach(g=>g.lines.forEach(l=>rates[l.itemCode]=rateFor(l.itemCode)));
  const R = {id:'R'+Date.now(), at:Date.now(), base:base(), vendorCode:$('vendor').value, vendorName:$('vendor').selectedOptions[0].text,
    gst:Number($('gst').value)||0, lbl:$('lbl').value, motherId:hubId(MOTHER), motherName:MOTHER.name, rates, groups};
  saveRun(R);
  await execute(R);
};

function showResult(R){
  $('result').innerHTML = `<table><tr><th>Hub</th><th>MR</th><th>Route</th><th class="n">Pcs</th><th>Transfer</th></tr>${R.groups.map(g=>`<tr>
    <td>${esc(g.hubName)}</td><td class="mono">${esc(g.mr?g.mr.no:'—')}</td>
    <td>${g.skip?`<span class="pill no" title="${esc(g.skip)}">skipped</span>`:g.route?`<span class="pill info">${esc(g.route.route)}</span>`:'—'}</td>
    <td class="n">${g.lines.reduce((a,l)=>a+l.quantity,0)}</td>
    <td class="mono">${g.hubId===R.motherId?'<span class="muted">stays at mother hub</span>':esc((g.transfer&&g.transfer.no)||(g.route&&g.route.transfer)||'—')}</td></tr>`).join('')}</table>
    <div class="muted" style="margin-top:6px">${[R.rfq,R.quote,R.awr,R.po,R.inv&&R.inv!=='existing'?R.inv:null,R.grn].filter(Boolean).map(esc).join(' → ')}</div>`;
}

/* ================= runs list ================= */
function renderHist(){
  const rs = getRuns(); if(!rs.length){ $('hist').textContent='None yet.'; return; }
  $('hist').innerHTML = `<table>${rs.slice(0,12).map(R=>{
    const pcs = R.groups.reduce((s,g)=>s+g.lines.reduce((a,l)=>a+l.quantity,0),0);
    const st = R.done ? '<span class="pill ok">done</span>' : R.err ? '<span class="pill no">stopped</span>' : '<span class="pill wait">in progress</span>';
    return `<tr><td><div>${st} <span class="muted">${new Date(R.at).toLocaleString('en-IN',{dateStyle:'short',timeStyle:'short'})}</span></div>
      <div class="muted">${R.groups.length} hub(s) · ${pcs} pcs${R.po?' · '+esc(R.po):''}${R.grn?' · '+esc(R.grn):''}</div>
      ${R.err?`<div class="err" style="font-size:12px">${esc(R.err.replace(/\s+\[.*\]$/,'').slice(0,140))}</div>`:''}</td>
      <td style="white-space:nowrap">${!R.done?`<button class="btn sm" data-res="${R.id}">Resume</button>`:''}${R.grn?` <button class="btn sm" data-lbl="${esc(R.grn)}">Labels</button>`:''} <button class="btn sm" data-show="${R.id}">View</button></td></tr>`;
  }).join('')}</table>`;
  $('hist').querySelectorAll('[data-res]').forEach(b=>b.onclick=()=>{ const R=getRuns().find(x=>x.id===b.dataset.res); if(R){ if(R.base && R.base!==base()){ log('This run was made on '+R.base+' — switch the server first.','bad'); return; } log('Resuming run from '+new Date(R.at).toLocaleString('en-IN')+'…'); execute(R); } });
  $('hist').querySelectorAll('[data-lbl]').forEach(b=>b.onclick=async()=>{ busy(true); try{ await labels(b.dataset.lbl); }catch(e){ log('✗ '+e.message,'bad'); } busy(false); });
  $('hist').querySelectorAll('[data-show]').forEach(b=>b.onclick=()=>{ const R=getRuns().find(x=>x.id===b.dataset.show); if(R) showResult(R); });
}

/* ================= transfers tracker ================= */
const TR_STATUS = {APPROVED:['wait','waiting for dispatch scan'], PROPOSED:['wait','proposed'], DISPATCHED:['info','in transit — waiting for receive scan'], IN_TRANSIT:['info','in transit'],
  RECEIVED:['ok','received'], RECEIVED_WITH_DISCREPANCY:['no','received short'], REVERSED:['no','reversed'], CANCELLED:['no','cancelled']};
function allTransfers(){
  const out=[];
  getRuns().forEach(R=>R.groups.forEach(g=>{
    const n = (g.transfer&&g.transfer.no) || (g.route&&g.route.transfer); if(!n) return;
    out.push({n, hub:g.hubName, pcs:g.lines.reduce((a,l)=>a+l.quantity,0), status:(g.transfer&&g.transfer.status)||'APPROVED', run:R.id, at:R.at, base:R.base});
  }));
  return out;
}
function renderTransfers(){
  const ts = allTransfers().filter(t=>!t.base || t.base===base());
  if(!ts.length){ $('trList').textContent='Transfers raised by this page appear here with their live status.'; return; }
  $('trList').innerHTML = `<table><tr><th>Transfer</th><th>To hub</th><th class="n">Pcs</th><th>Status</th></tr>${ts.slice(0,40).map(t=>{
    const [c,txt] = TR_STATUS[t.status] || ['info', t.status];
    return `<tr><td class="mono">${esc(t.n)}</td><td>${esc(t.hub)}</td><td class="n">${t.pcs}</td><td><span class="pill ${c}">${esc(txt)}</span></td></tr>`;
  }).join('')}</table>`;
}
$('refreshTr').onclick = async () => {
  if(!S.get('a_tok')){ log('Sign in to the console to refresh transfer status.','bad'); return; }
  const rs = getRuns(); let n=0;
  for(const R of rs){ if(R.base && R.base!==base()) continue;
    for(const g of R.groups){
      const no = (g.transfer&&g.transfer.no) || (g.route&&g.route.transfer); if(!no) continue;
      if(g.transfer && /^(RECEIVED|REVERSED|CANCELLED)$/.test(g.transfer.status)) continue;
      try{ const t = await api('GET',`/transfers/${enc(no)}`); g.transfer = {no, status:t.status}; n++; }catch(e){}
    }
  }
  S.set('runs', JSON.stringify(rs)); renderTransfers(); log(`Refreshed ${n} transfer status(es).`,'ok');
};

/* ================= reprint ================= */
$('reprint').onclick = async () => {
  const grn = $('ref').value.trim().toUpperCase(); if(!/^GRN-/.test(grn)){ log('Type the GRN number first.','bad'); return; }
  busy(true); try{ await labels(grn); }catch(e){ log('✗ '+e.message,'bad'); } busy(false);
};

if(PANEL){
  ['cardServer','cardAdmin','cardInstall'].forEach(id=>$(id)&&$(id).classList.add('hide'));
  const host = base().replace(/^https?:\/\//,'').replace(/\/api\/v1$/,'');
  const sub = ROOT.querySelector('.top .sub'); if(sub) sub.innerHTML = 'Running inside the Cercle console · server <b>'+esc(host)+'</b>'+(/^app\./.test(host)?' <span class="pill no">PRODUCTION</span>':' <span class="pill info">TEST</span>');
  const back = ROOT.querySelector('.top a.muted'); if(back) back.remove();
  const x = document.createElement('button'); x.className='btn'; x.textContent='Close ✕'; x.onclick = OPTS.onClose; ROOT.querySelector('.top').appendChild(x);
  if(!S.get('a_tok')) log('Sign in to the Cercle console first, then reopen this panel.','bad');
} else {
  const bl = $('bmLink'); if(bl) bl.href = BOOKMARKLET;
}
renderHist(); renderTransfers(); refreshUI();

}

function mountSite(){
  const st = document.createElement('style'); st.textContent = CSS_SITE; document.head.appendChild(st);
  document.body.innerHTML = BODY;
  app(document, document.documentElement, {panel:false});
}

function detectBase(){
  const h = location.host;
  if(h==='console.cercleos.io' || h==='app.cercleos.io') return 'https://app.cercleos.io/api/v1';
  if(h==='test-console.cercleos.io' || h==='test.cercleos.io') return 'https://test.cercleos.io/api/v1';
  const hit = performance.getEntriesByType('resource').map(e=>e.name).find(n=>n.includes('/api/v1/'));
  return hit ? hit.slice(0, hit.indexOf('/api/v1')+7) : null;
}
let HOST = null;
function panel(){
  if(HOST){ HOST.style.display = HOST.style.display==='none' ? 'block' : 'none'; return; }
  const b = detectBase();
  if(!b){ alert('Open this bookmark on the Cercle console (console.cercleos.io/scm or test-console.cercleos.io/scm).'); return; }
  HOST = document.createElement('div'); HOST.id = 'hala-osi-host';
  HOST.style.cssText = 'position:fixed;inset:0;z-index:2147483000;overflow:auto';
  const sr = HOST.attachShadow({mode:'open'});
  sr.innerHTML = '<style>'+CSS_SHADOW+'</style><div class="osi-body">'+BODY+'</div>';
  document.body.appendChild(HOST);
  let theme = localStorage.getItem('hala_osi_theme') || 'dark'; HOST.setAttribute('data-theme', theme);
  app(sr, HOST, {panel:true, base:b, onClose:()=>{ HOST.style.display='none'; }});
}
window.HalaOSI = {mountSite, panel};
})();
