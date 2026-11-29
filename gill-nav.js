// Gill Auto Group — shared top navigation and page title styles.
// Every page imports this file, so the header looks and behaves the same everywhere.

const LOGO = '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="1" y="1" width="46" height="46" rx="11" fill="#fff" fill-opacity=".08" stroke="#c9a227" stroke-width="2"/><path d="M33 17.5A11 11 0 1 0 35 26h-10" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M9 37h30" stroke="#c9a227" stroke-width="2" stroke-linecap="round"/></svg>';

export const APPS = [
  ['home', 'Home', 'index.html'],
  ['rdr', 'RDR Tracker', 'rdr.html'],
  ['payoff', 'Payoffs', 'payoff.html'],
  ['trades', 'Dealer Trades', 'trade.html'],
  ['gas', 'Gas Log', 'gas.html'],
];

// Which apps a team-list entry can open.
export function access(d) {
  const admin = d?.role === 'admin';
  return {
    home: true,
    rdr: admin || (!!d && d.rdr !== false),
    payoff: admin || d?.payoff === true,
    trades: admin || d?.trades === true,
    gas: admin || !!d?.gasRole,
    team: admin,
  };
}

const CSS = `
.gn{background:linear-gradient(100deg,#0b1f52 0%,#0f2a6b 55%,#1a3f9e 100%);border-bottom:3px solid #c9a227;color:#fff;font:15px/1.4 Inter,system-ui,sans-serif;position:relative;z-index:5}
.gn *{box-sizing:border-box}
.gn-in{max-width:1340px;margin:0 auto;padding:0 max(4vw,16px);display:flex;align-items:center;gap:6px 20px;min-height:64px;flex-wrap:wrap}
.gn-brand{display:flex;align-items:center;gap:10px;color:#fff;text-decoration:none;flex:none;padding:8px 0}
.gn-brand svg{width:38px;height:38px;flex:none}
.gn-brand b{display:block;font:600 17px/1.1 "Space Grotesk",Inter,sans-serif;color:#fff}
.gn-brand small{display:block;font:600 11px Inter,sans-serif;color:#c9a227;letter-spacing:.02em}
.gn-links{display:flex;gap:2px;flex:1 1 auto;overflow-x:auto;scrollbar-width:none;align-self:stretch}
.gn-links::-webkit-scrollbar{display:none}
.gn-links a{flex:none;display:flex;align-items:center;padding:0 14px;min-height:64px;color:#c9d6f5;text-decoration:none;font-weight:600;white-space:nowrap;border-bottom:3px solid transparent;margin-bottom:-3px}
.gn-links a:hover{color:#fff;background:rgba(255,255,255,.06)}
.gn-links a[aria-current=page]{color:#fff;border-bottom-color:#c9a227}
.gn-me{display:flex;align-items:center;gap:8px;flex:none;font-size:14px}
.gn-me span{color:#c9d6f5;white-space:nowrap}
.gn-me a,.gn-me button{display:inline-flex;align-items:center;min-height:36px;padding:0 12px;border:1px solid rgba(255,255,255,.45);border-radius:8px;background:transparent;color:#fff;font:600 14px Inter,sans-serif;text-decoration:none;cursor:pointer;white-space:nowrap}
.gn-me a:hover,.gn-me button:hover{background:rgba(255,255,255,.12)}
.gn-me a.gold{border-color:#c9a227;color:#c9a227}
.gn a:focus-visible,.gn button:focus-visible{outline:2px solid #c9a227;outline-offset:2px}
@media(max-width:900px){
  .gn-in{padding-top:6px}
  .gn-brand{order:1;flex:1 1 auto}.gn-me{order:2}.gn-me span,.gn-me a.gold{display:none}
  .gn-brand svg{width:34px;height:34px}.gn-me button{min-height:34px;padding:0 10px;font-size:13px}
  .gn-links{order:3;flex-basis:100%;margin:0 calc(-1*max(4vw,16px));padding:0 max(4vw,16px)}
  .gn-links a{min-height:46px;padding:0 12px;font-size:14px}
}
.ptitle{max-width:1340px;margin:0 auto;padding:26px max(4vw,16px) 14px;display:flex;justify-content:space-between;align-items:flex-end;gap:10px 20px;flex-wrap:wrap}
.ptitle h1{margin:0;font:600 clamp(28px,3.6vw,38px)/1.08 "Space Grotesk",Inter,sans-serif}
.ptitle p{margin:4px 0 0;font-size:15px;opacity:.7}
.ptitle .pmeta{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
`;

function injectCss() {
  if (document.getElementById('gn-css')) return;
  const s = document.createElement('style');
  s.id = 'gn-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/**
 * Draw the nav into <div id="gnav">.
 * active: one of the APPS keys. staff: the person's team-list entry (or null while loading / signed out).
 * onSignOut: called when Sign out is clicked.
 */
export function mountNav(active, staff, onSignOut) {
  injectCss();
  const el = document.getElementById('gnav');
  if (!el) return;
  const a = access(staff);
  const links = staff ? APPS.filter(([k]) => a[k]).map(([k, label, href]) =>
    '<a href="' + href + '"' + (k === active ? ' aria-current="page"' : '') + '>' + label + '</a>').join('') : '';
  const me = staff ? '<span>' + esc(staff.name || '') + '</span>' +
    (a.team ? '<a class="gold" href="rdr.html#team">Team access</a>' : '') +
    '<button type="button" id="gn-out">Sign out</button>' : '';
  el.innerHTML = '<nav class="gn" aria-label="Gill Auto apps"><div class="gn-in">' +
    '<a class="gn-brand" href="index.html">' + LOGO + '<span><small>Gill Auto Group</small><b>Team tools</b></span></a>' +
    '<div class="gn-links">' + links + '</div><div class="gn-me">' + me + '</div></div></nav>';
  const out = document.getElementById('gn-out');
  if (out && onSignOut) out.onclick = onSignOut;
  const cur = el.querySelector('[aria-current=page]');
  if (cur) cur.scrollIntoView({ block: 'nearest', inline: 'center' });
}

injectCss();
