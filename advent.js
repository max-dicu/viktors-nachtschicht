'use strict';
// Adventskalender für Viktors Nachtschicht: Münzen, exklusive Büro-Skins (Weihnachtsdeko fürs Wachbüro), Code-Skins und Shop.
(function () {
  if (!window.Advent) return;
  const ls = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  let coins = +ls.get('vn-coins') || 0;
  let owned = []; try { owned = JSON.parse(ls.get('vn-skins') || '[]'); } catch (e) { owned = []; }
  let eqId = ls.get('vn-skin') || '';
  const saveAll = () => { ls.set('vn-coins', String(coins)); ls.set('vn-skins', JSON.stringify(owned)); ls.set('vn-skin', eqId); };

  // ---------- Zeichnen ----------
  const blot = (c, x, y, r, a, col) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); };
  const BULB = ['255,60,60', '60,220,90', '255,210,60', '80,160,255', '255,120,220'];
  function garland(W, H) { const pts = []; const n = 3; for (let k = 0; k < n; k++) { const x0 = W * (0.04 + k * 0.31), x1 = x0 + W * 0.31; for (let i = 0; i <= 8; i++) { const u = i / 8; pts.push([x0 + (x1 - x0) * u, H * 0.04 + Math.sin(u * Math.PI) * H * 0.07]); } } return pts; }
  function lightsDeco(c, W, H, t) { const p = garland(W, H); c.strokeStyle = '#111'; c.lineWidth = 2; c.beginPath(); p.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke();
    p.forEach(([x, y], i) => { const on = Math.sin(t * 3 + i * 1.7) > -0.3; c.fillStyle = on ? `rgb(${BULB[i % 5]})` : '#333'; c.beginPath(); c.ellipse(x, y + H * 0.012, W * 0.005, H * 0.012, 0, 0, 7); c.fill(); }); }
  function lightsGlow(c, W, H, t) { garland(W, H).forEach(([x, y], i) => { if (Math.sin(t * 3 + i * 1.7) > -0.3) blot(c, x, y + H * 0.012, H * 0.06, 0.5, BULB[i % 5]); }); }
  function treeDeco(c, W, H, t) { const x = W * 0.26, by = H * 0.74, h = H * 0.2;
    c.fillStyle = '#3a2412'; c.fillRect(x - W * 0.008, by - h * 0.12, W * 0.016, h * 0.12);
    for (let k = 0; k < 3; k++) { const y0 = by - h * 0.12 - k * h * 0.26, w = W * (0.06 - k * 0.015); c.fillStyle = k % 2 ? '#1a5a2a' : '#1f6a32'; c.beginPath(); c.moveTo(x - w, y0); c.lineTo(x + w, y0); c.lineTo(x, y0 - h * 0.36); c.fill(); }
    for (let i = 0; i < 9; i++) { const yy = by - h * (0.18 + (i % 3) * 0.24), xx = x + Math.sin(i * 2.3) * W * 0.03 * (1 - (i % 3) * 0.3); c.fillStyle = `rgb(${BULB[i % 5]})`; c.beginPath(); c.arc(xx, yy, H * 0.007, 0, 7); c.fill(); }
    c.fillStyle = '#ffd23a'; star(c, x, by - h * 0.9, H * 0.022); }
  function treeGlow(c, W, H, t) { const x = W * 0.26, by = H * 0.74, h = H * 0.2; blot(c, x, by - h * 0.9, H * 0.07, 0.6 + Math.sin(t * 4) * 0.2, '255,210,60'); for (let i = 0; i < 9; i++) { if (Math.sin(t * 2 + i) < 0) continue; const yy = by - h * (0.18 + (i % 3) * 0.24), xx = x + Math.sin(i * 2.3) * W * 0.03 * (1 - (i % 3) * 0.3); blot(c, xx, yy, H * 0.025, 0.5, BULB[i % 5]); } }
  function star(c, x, y, r) { c.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, rr = i % 2 ? r * 0.45 : r; c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } c.closePath(); c.fill(); }
  const flakes = []; function snowDeco(c, W, H, t) { if (flakes.length < 70) flakes.push({ x: Math.random(), y: Math.random(), v: 0.02 + Math.random() * 0.04, r: 1 + Math.random() * 2 });
    c.fillStyle = 'rgba(235,245,255,.85)'; for (const f of flakes) { f.y += f.v / 60; if (f.y > 1) { f.y = 0; f.x = Math.random(); } c.beginPath(); c.arc((f.x + Math.sin(t + f.r * 3) * 0.01) * W, f.y * H, f.r, 0, 7); c.fill(); }
    for (const [x, y] of [[0, 0], [W, 0], [0, H], [W, H]]) blot(c, x, y, Math.min(W, H) * 0.3, 0.35, '220,240,255'); }
  function kranzDeco(c, W, H, t) { const x = W * 0.76, y = H * 0.75, r = W * 0.035; c.strokeStyle = '#1f5a2a'; c.lineWidth = H * 0.018; c.beginPath(); c.ellipse(x, y, r, r * 0.35, 0, 0, 7); c.stroke();
    for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.4, cx = x + Math.cos(a) * r, cy = y + Math.sin(a) * r * 0.35; c.fillStyle = '#b01818'; c.fillRect(cx - W * 0.004, cy - H * 0.05, W * 0.008, H * 0.05); const fl = 1 + Math.sin(t * 15 + i) * 0.15; c.fillStyle = '#ffd86a'; c.beginPath(); c.ellipse(cx, cy - H * 0.058, W * 0.003 * fl, H * 0.009 * fl, 0, 0, 7); c.fill(); } }
  function kranzGlow(c, W, H, t) { const x = W * 0.76, y = H * 0.75, r = W * 0.035; for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.4; blot(c, x + Math.cos(a) * r, y + Math.sin(a) * r * 0.35 - H * 0.058, H * 0.06 * (1 + Math.sin(t * 13 + i) * 0.1), 0.45, '255,190,90'); } }
  function snowman(c, W, H, t) { const x = W * 0.555, by = H * 0.74 + H * 0.045, s = H * 0.17;
    c.fillStyle = '#aeb4bf'; [[0.25, 0.2], [0.55, 0.15], [0.78, 0.1]].forEach(([u, rr]) => { c.beginPath(); c.arc(x, by - s * u, s * rr, 0, 7); c.fill(); });
    const look = Math.sin(t * 0.3) > 0.6 ? 1 : 0; const ex = x - s * 0.04 + look * s * 0.03;
    c.fillStyle = '#000'; c.beginPath(); c.arc(ex - s * 0.03, by - s * 0.8, s * 0.018, 0, 7); c.arc(ex + s * 0.03, by - s * 0.8, s * 0.018, 0, 7); c.fill();
    c.fillStyle = '#e06a1a'; c.beginPath(); c.moveTo(ex, by - s * 0.77); c.lineTo(ex + s * 0.12, by - s * 0.76); c.lineTo(ex, by - s * 0.74); c.fill();
    c.fillStyle = '#111'; c.fillRect(x - s * 0.08, by - s * 0.92, s * 0.16, s * 0.02); c.fillRect(x - s * 0.05, by - s * 1.02, s * 0.1, s * 0.1);
    c.fillStyle = '#9a1010'; c.fillRect(x - s * 0.1, by - s * 0.68, s * 0.2, s * 0.03); }
  function giftsDeco(c, W, H, t) { const bx = (x, y, w, h, col, sh) => { c.save(); c.translate(x + (sh ? Math.sin(t * 40) * 2 : 0), y); c.fillStyle = col; c.fillRect(-w / 2, -h, w, h); c.fillStyle = '#ffd23a'; c.fillRect(-w * 0.07, -h, w * 0.14, h); c.fillRect(-w / 2, -h * 0.6, w, h * 0.12); c.restore(); };
    const sh = (t % 6) < 0.6; bx(W * 0.24, H * 0.87, W * 0.07, H * 0.09, '#a01818', false); bx(W * 0.3, H * 0.87, W * 0.05, H * 0.06, '#1f6a32', sh); bx(W * 0.72, H * 0.87, W * 0.06, H * 0.08, '#2a4aa0', false); bx(W * 0.77, H * 0.87, W * 0.045, H * 0.12, '#6a2aa0', false); }
  function krampusDeco(c, W, H, t) { const x = W * 0.5, y = H * 0.3, r = H * 0.06; c.fillStyle = '#2a120c'; c.beginPath(); c.ellipse(x, y, r * 0.8, r, 0, 0, 7); c.fill();
    c.fillStyle = '#1a0a06'; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(x + s * r * 0.4, y - r * 0.7); c.quadraticCurveTo(x + s * r * 1.8, y - r * 1.2, x + s * r * 1.2, y - r * 2.2); c.quadraticCurveTo(x + s * r * 1.2, y - r * 1.3, x + s * r * 0.2, y - r * 0.8); c.fill(); }
    c.fillStyle = '#e8e0c8'; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(x - r * 0.4 + i * r * 0.16, y + r * 0.45); c.lineTo(x - r * 0.33 + i * r * 0.16, y + r * 0.7); c.lineTo(x - r * 0.26 + i * r * 0.16, y + r * 0.45); c.fill(); }
    c.strokeStyle = '#4a4030'; c.lineWidth = 3; for (const cx of [W * 0.32, W * 0.68]) { c.beginPath(); for (let i = 0; i < 9; i++) { const yy = i * H * 0.025, xx = cx + Math.sin(t * 1.2 + i * 0.4) * 4; c.moveTo(xx - 4, yy); c.lineTo(xx + 4, yy + H * 0.02); } c.stroke(); } }
  function krampusGlow(c, W, H, t) { const x = W * 0.5, y = H * 0.3, r = H * 0.06, a = 0.6 + Math.sin(t * 5) * 0.3; blot(c, x - r * 0.3, y - r * 0.1, r * 0.5, a, '255,30,0'); blot(c, x + r * 0.3, y - r * 0.1, r * 0.5, a, '255,30,0'); }
  function discoDeco(c, W, H, t) { const x = W / 2, y = H * 0.17, r = H * 0.025; c.save(); c.beginPath(); c.arc(x, y, r, 0, 7); c.clip(); for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) { c.fillStyle = (i + j + Math.floor(t * 6)) % 3 ? '#9aa' : '#fff'; c.fillRect(x - r + i * r / 3, y - r + j * r / 3, r / 3 - 1, r / 3 - 1); } c.restore(); }
  function discoGlow(c, W, H, t) { for (let i = 0; i < 7; i++) { const a = t * 0.9 + i * 0.9; blot(c, W / 2 + Math.cos(a) * W * 0.35, H * 0.5 + Math.sin(a * 1.3) * H * 0.3, H * 0.12, 0.35, BULB[i % 5]); } }
  function neonGlow(c, W, H, t) { const fl = Math.random() < 0.03 ? 0.2 : 1; const line = (pts, col) => { c.strokeStyle = `rgba(${col},${0.25 * fl})`; c.lineWidth = 14; c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); c.stroke(); c.strokeStyle = `rgba(${col},${0.9 * fl})`; c.lineWidth = 3; c.stroke(); };
    if (window._vn && window._vn.doorQuad) { line(window._vn.doorQuad('L'), '255,60,200'); line(window._vn.doorQuad('R'), '60,220,255'); } }
  function bloodDeco(c, W, H, t) { c.fillStyle = '#5a0000'; for (let i = 0; i < 24; i++) { const x = (i * 0.0437 + 0.02) * W, len = H * (0.03 + ((i * 7) % 5) * 0.02 + (Math.sin(t * 0.5 + i) + 1) * 0.01); c.fillRect(x, 0, 3 + (i % 3), len); c.beginPath(); c.arc(x + 2, len, 3, 0, 7); c.fill(); }
    c.fillStyle = 'rgba(110,0,0,.7)'; const hx = W * 0.42, hy = H * 0.38, s = H * 0.03; c.beginPath(); c.ellipse(hx, hy, s, s * 1.2, 0, 0, 7); c.fill(); for (let f = 0; f < 4; f++) c.fillRect(hx - s + f * s * 0.55, hy - s * 2.4, s * 0.35, s * 1.4); }
  function goldDeco(c, W, H, t) { c.fillStyle = '#c8a040'; c.fillRect(W * 0.2, H * 0.735, W * 0.6, H * 0.006); const sh = (t * 0.3 % 1); const g = c.createLinearGradient(W * (0.2 + sh * 0.6) - 40, 0, W * (0.2 + sh * 0.6) + 40, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, 'rgba(255,255,220,.9)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(W * 0.2, H * 0.733, W * 0.6, H * 0.01); }
  function plantDeco(c, W, H) { const x = W * 0.29, y = H * 0.74; c.fillStyle = '#7a3a1a'; c.beginPath(); c.moveTo(x - W * 0.02, y - H * 0.05); c.lineTo(x + W * 0.02, y - H * 0.05); c.lineTo(x + W * 0.015, y); c.lineTo(x - W * 0.015, y); c.fill(); c.fillStyle = '#2a6a2a'; for (let i = 0; i < 7; i++) { c.save(); c.translate(x, y - H * 0.05); c.rotate(-1.2 + i * 0.4); c.beginPath(); c.ellipse(0, -H * 0.05, W * 0.006, H * 0.05, 0, 0, 7); c.fill(); c.restore(); } }
  function catDeco(c, W, H, t) { const x = W * 0.83, y = H * 0.74, s = H * 0.06; c.fillStyle = '#0a0a0c'; c.beginPath(); c.ellipse(x, y - s * 0.5, s * 0.7, s * 0.5, 0, 0, 7); c.fill(); c.beginPath(); c.arc(x - s * 0.5, y - s * 1.05, s * 0.35, 0, 7); c.fill(); c.beginPath(); c.moveTo(x - s * 0.8, y - s * 1.25); c.lineTo(x - s * 0.7, y - s * 1.6); c.lineTo(x - s * 0.55, y - s * 1.35); c.moveTo(x - s * 0.45, y - s * 1.35); c.lineTo(x - s * 0.3, y - s * 1.6); c.lineTo(x - s * 0.22, y - s * 1.25); c.fill();
    c.strokeStyle = '#0a0a0c'; c.lineWidth = s * 0.12; c.beginPath(); c.moveTo(x + s * 0.6, y - s * 0.4); c.quadraticCurveTo(x + s * 1.2, y - s * (0.6 + Math.sin(t * 2) * 0.4), x + s * 1.1, y - s * 1.2); c.stroke(); }
  function catGlow(c, W, H, t) { if ((t % 5) < 0.15) return; const x = W * 0.83, y = H * 0.74, s = H * 0.06; blot(c, x - s * 0.62, y - s * 1.08, s * 0.18, 0.9, '200,255,80'); blot(c, x - s * 0.38, y - s * 1.08, s * 0.18, 0.9, '200,255,80'); }
  const both = (...fs) => (c, W, H, t, G) => fs.forEach(f => f && f(c, W, H, t, G));

  const SK = {
    lichter: { name: 'Lichterketten-Büro', icon: '💡', deco: lightsDeco, glow: lightsGlow },
    baum: { name: 'Mini-Weihnachtsbaum', icon: '🎄', deco: treeDeco, glow: treeGlow },
    schnee: { name: 'Schnee im Büro', icon: '❄️', deco: snowDeco, lamp: '170,210,255', bulb: '#d8f0ff' },
    kranz: { name: 'Adventskranz', icon: '🕯️', deco: kranzDeco, glow: kranzGlow },
    schneemann: { name: 'Gruseliger Schneemann', icon: '☃️', figurine: snowman },
    geschenke: { name: 'Geschenke-Stapel', icon: '🎁', deco: giftsDeco },
    krampus: { name: 'Krampus-Wache', icon: '👹', deco: krampusDeco, glow: krampusGlow, lamp: '210,40,25', bulb: '#ff5030' },
    stillenacht: { name: 'Stille Nacht', icon: '🌟', deco: both(lightsDeco, treeDeco, kranzDeco, giftsDeco, snowDeco), glow: both(lightsGlow, treeGlow, kranzGlow), figurine: snowman, lamp: '255,214,130', bulb: '#fff0c0' },
    disco: { name: 'Disco-Büro', icon: '🪩', deco: discoDeco, glow: discoGlow, lamp: '220,120,255' },
    neon: { name: 'Neon-Wache', icon: '💜', glow: neonGlow, mon: '#d08aff', monGlow: '200,100,255' },
    amber: { name: 'Bernstein-Monitore', icon: '🟠', mon: '#ffb84a', monGlow: '255,170,60', lamp: '255,170,80' },
    blut: { name: 'Blutige Nacht', icon: '🩸', deco: bloodDeco, lamp: '170,20,20', bulb: '#ff3030' },
    gold: { name: 'Goldenes Büro', icon: '👑', deco: goldDeco, lamp: '255,215,120', mon: '#ffd86a', monGlow: '255,215,100' },
    blaulicht: { name: 'Blaues Licht', icon: '🔵', lamp: '90,150,255', bulb: '#b8d4ff' },
    gruenlicht: { name: 'Grünes Licht', icon: '🟢', lamp: '90,230,120', bulb: '#c8ffd0' },
    pflanze: { name: 'Büropflanze', icon: '🪴', deco: plantDeco },
    katze: { name: 'Schwarze Katze', icon: '🐈‍⬛', deco: catDeco, glow: catGlow }
  };
  const CODES = {'iwroui':'disco', 'agcsii':'neon', '1y4g30b':'amber', 'ptz8j8':'blut', '13h03o0':'gold'};
  function h(s) { let x = 5381; for (const ch of s) x = ((x * 33) ^ ch.charCodeAt(0)) >>> 0; return x.toString(36); }
  function apply() { window.vnSkin = eqId && SK[eqId] ? SK[eqId] : null; }
  apply(); window.vnSkins = SK;
  const ex = (id, desc) => ({ t: 'skin', kind: 'exklusiv', id, icon: SK[id].icon, name: SK[id].name, desc });
  const cd = (id, desc) => ({ t: 'skin', kind: 'code', id, icon: SK[id].icon, name: SK[id].name, desc: desc || 'Ein Code-Skin fürs Wachbüro – sonst nur mit Geheimcode!' });
  const R = [
    { t: 'coins', n: 20 }, { t: 'coins', n: 30 }, { t: 'coins', n: 40 }, { t: 'coins', n: 50 }, { t: 'coins', n: 60 },
    { t: 'coins', n: 100, icon: '💰', desc: 'Nikolaus hat dir was vor die Bürotür gestellt …' },
    ex('lichter', 'Bunte Lichterketten unter der Decke – sie blinken auch, wenn Viktor kommt.'),
    cd('amber'), { t: 'coins', n: 80 },
    ex('baum', 'Ein kleiner leuchtender Baum auf deinem Schreibtisch.'),
    cd('neon'),
    ex('schnee', 'Es schneit – im Büro. Kaltes blaues Licht, Frost an den Ecken.'),
    { t: 'coins', n: 100 },
    ex('kranz', 'Vier flackernde Kerzen. Zähl sie. Es waren eben noch fünf.'),
    cd('disco'),
    ex('schneemann', 'Ersetzt die Figur auf dem Tisch. Manchmal dreht er den Kopf zu dir.'),
    { t: 'coins', n: 120 },
    cd('blut'),
    ex('geschenke', 'Geschenke auf dem Boden. Eins davon wackelt.'),
    { t: 'coins', n: 150, icon: '💰' },
    cd('gold'),
    ex('krampus', 'Krampus-Maske an der Wand, Ketten von der Decke und rotes Licht.'),
    { t: 'coins', n: 200, icon: '💰' },
    ex('stillenacht', 'Das Hauptgeschenk: Lichterketten, Baum, Adventskranz, Geschenke, Schnee, goldenes Licht – und der Schneemann wacht mit dir.')
  ];
  const SHOP = ['blaulicht', 'gruenlicht', 'pflanze', 'katze'].map((id, i) => ({ id, name: SK[id].name, icon: SK[id].icon, price: [100, 100, 150, 250][i] }));
  const grant = id => { if (!owned.includes(id)) owned.push(id); saveAll(); };
  const equip = id => { eqId = id; saveAll(); apply(); };
  function bgFx(g, t, W, H) {
    for (let i = 0; i < 4; i++) { const y = ((t * 40 + i * H / 4) % H); g.fillStyle = 'rgba(160,130,255,.05)'; g.fillRect(0, y, W, 2); }
    const ex2 = W * 0.08, ey = H * 0.55; if (Math.sin(t * 0.7) > 0.2) { g.fillStyle = 'rgba(255,30,30,.8)'; g.fillRect(ex2, ey, 4, 2); g.fillRect(ex2 + 10, ey, 4, 2); }
  }
  const A = Advent.create({
    key: 'nachtschicht', title: 'NACHT-ADVENT', coinName: 'Münzen', coinIcon: '🪙',
    fontUrl: 'https://fonts.googleapis.com/css2?family=VT323&family=Creepster&display=swap',
    theme: { style: 'monitor', particles: 'static', music: 'horror', bg: 'radial-gradient(ellipse at 50% 0%,#2a1a4a,#0a0614 60%,#030208)', bgSolid: '#0a0614', text: '#e6defa', acc: '#a98bff', acc2: '#ff3b8a', door: '#0b0816', inside: 'radial-gradient(circle,#3a2a6a,#0a0614)', num: '#c9b8ff', font: 'VT323,monospace', tfont: 'Creepster,cursive', nfont: 'VT323,monospace', card: 'linear-gradient(170deg,#1a1030,#05030a)', ray: 'rgba(170,140,255,.35)', deco: ['📹', '🕯️', '🔦'], burst: ['#a98bff', '#ff3b8a', '#ffffff', '#3ddcff'], amount: 70, bgFx },
    rewards: R, shop: SHOP, shopTitle: '🛒 Büro-Shop (für deine Münzen)',
    getCoins: () => coins, addCoins: n => { coins += n; saveAll(); }, grant, equip, equipped: () => eqId, owns: id => owned.includes(id),
    buy: id => { const it = SHOP.find(s => s.id === id); if (!it || coins < it.price) return false; coins -= it.price; grant(id); return true; },
    redeem: code => { const id = CODES[h(code)]; if (!id) return null; if (owned.includes(id)) return 'have'; grant(id); return cd(id, 'Geheimcode richtig! Dein Büro sieht jetzt anders aus.'); },
    ownedList: () => [{ id: '', icon: '🏚️', name: 'Normales Büro' }].concat(owned.filter(id => SK[id]).map(id => ({ id, icon: SK[id].icon, name: SK[id].name }))),
    invTitle: '🏚️ Deine Büro-Skins', equipText: ' ist jetzt in deinem Wachbüro!', invNote: 'Antippen zum Einrichten – du siehst es in der nächsten Nacht.'
  });
  const acts = document.querySelector('#menu .actions');
  if (acts) { const b = A.button('🎄 Adventskalender', 'btn'); b.style.cssText = 'border-color:#a98bff;box-shadow:0 0 14px rgba(169,139,255,.5)'; acts.appendChild(b); }
})();
