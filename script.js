const P = [['#ffd9a0', '#ff8a5c', '#5b3a6b', '#fff3d6'], ['#a9d6e5', '#2c6e8f', '#0f2b46', '#ffe9a8'], ['#f5c6d0', '#c24b6b', '#3b1f3f', '#ffe3c2'], ['#c7e8c0', '#4f9d6c', '#173d33', '#fff2b8'], ['#d4cdf4', '#6e5bd1', '#1d1b4a', '#ffd8b0'], ['#f9e1a8', '#e0902b', '#4a2a14', '#fff8e1']];
const D = [
    ['Alpine dawn', 'Landscape', 'Nikon Z7 · 24mm · f/8', 400, 300, 0],
    ['Studio light', 'Portrait', 'Canon R5 · 85mm · f/1.8', 400, 520, 2],
    ['Night bazaar', 'Street', 'Sony A7 III · 35mm · f/2', 400, 420, 1],
    ['Concrete arches', 'Architecture', 'Fuji X-T4 · 16mm · f/5.6', 400, 560, 4],
    ['Salt flats', 'Landscape', 'Nikon Z7 · 35mm · f/11', 400, 260, 5],
    ['Rain on Main St', 'Street', 'Leica Q2 · 28mm · f/2.8', 400, 500, 1],
    ['Eyes up', 'Portrait', 'Canon R5 · 50mm · f/2', 400, 400, 3],
    ['Glass tower', 'Architecture', 'Sony A7 III · 24mm · f/8', 400, 600, 4],
    ['Green valley', 'Landscape', 'Fuji X-T4 · 18mm · f/9', 400, 320, 3],
    ['The vendor', 'Portrait', 'Leica Q2 · 28mm · f/2', 400, 480, 5],
    ['Crossing', 'Street', 'Sony A7 III · 50mm · f/4', 400, 340, 2],
    ['Spiral stair', 'Architecture', 'Fuji X-T4 · 23mm · f/4', 400, 440, 0]
].map((d, i) => ({ id: i + 1, t: d[0], c: d[1], m: d[2], w: d[3], h: d[4], p: P[d[5]] }));
const cats = ['All', ...new Set(D.map(d => d.c))];
const $ = s => document.querySelector(s);
const rnd = (s => () => (s = (s * 9301 + 49297) % 233280) / 233280);

function scene(d) {
    const [a, b, c, x] = d.p, { w, h, id } = d, r = rnd(id * 7), g = 'g' + id;
    let s = `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#${g})"/>`;
    if (d.c === 'Landscape') {
        s += `<circle cx="${w * (.25 + r() * .5)}" cy="${h * .35}" r="${h * .1}" fill="${x}"/>`;
        for (let k = 0; k < 3; k++) { const y = h * (.5 + k * .14), o = k * .28 + .4; let p = `M0 ${h}V${y}`; for (let i = 0; i <= 4; i++)p += `L${i * w / 4} ${y - r() * h * .22}`; s += `<path d="${p}V${h}Z" fill="${c}" opacity="${o}"/>` }
    } else if (d.c === 'Portrait') {
        s += `<circle cx="${w / 2}" cy="${h * .4}" r="${w * .16}" fill="${c}"/><path d="M${w * .15} ${h}Q${w * .2} ${h * .62} ${w / 2} ${h * .62}T${w * .85} ${h}Z" fill="${c}"/><circle cx="${w * .72}" cy="${h * .22}" r="${w * .1}" fill="${x}" opacity=".7"/>`;
    } else if (d.c === 'Street') {
        let px = 0; while (px < w) { const bw = 40 + r() * 70, bh = h * (.3 + r() * .45); s += `<rect x="${px}" y="${h - bh}" width="${bw - 4}" height="${bh}" fill="${c}"/>`; for (let wy = h - bh + 14; wy < h - 14; wy += 26)if (r() > .4) s += `<rect x="${px + 8}" y="${wy}" width="10" height="12" fill="${x}"/>`; px += bw }
        s += `<rect x="${w * .78}" y="${h * .45}" width="5" height="${h * .55}" fill="${x}"/><circle cx="${w * .78 + 2}" cy="${h * .45}" r="14" fill="${x}" opacity=".9"/>`;
    } else {
        for (let k = 0; k < 6; k++) { const bw = w / 6; s += `<rect x="${k * bw}" y="0" width="${bw * .55}" height="${h}" fill="${c}" opacity="${.35 + k * .1}"/>` }
        s += `<path d="M${w * .2} ${h}V${h * .55}A${w * .3} ${w * .3} 0 0 1 ${w * .8} ${h * .55}V${h}Z" fill="${x}" opacity=".85"/><path d="M${w * .35} ${h}V${h * .62}A${w * .15} ${w * .15} 0 0 1 ${w * .65} ${h * .62}V${h}Z" fill="${c}"/>`;
    }
    return `<img src="images/${d.t}.jpg" alt="${d.t}" loading="lazy">`;
}

let active = 'All';
function visible() { return D.filter(d => active === 'All' || d.c === active) }
function renderFilters() {
    $('#filters').innerHTML = cats.map(c => `<button type="button" class="chip" data-c="${c}" aria-pressed="${c === active}">${c}<span>${c === 'All' ? D.length : D.filter(d => d.c === c).length}</span></button>`).join('');
}
function renderGallery() {
    $('#gallery').innerHTML = D.map(d => `<figure class="item" data-id="${d.id}"><button type="button" class="thumb" aria-label="Open ${d.t}, ${d.c}"><span class="media" style="--r:${d.w}/${d.h}">${scene(d)}</span><span class="cap"><b>${d.t}</b><small>${d.c} · ${d.m}</small></span></button></figure>`).join('');
}
function applyFilter() {
    const ok = new Set(visible().map(d => d.id));
    document.querySelectorAll('.item').forEach(el => el.classList.toggle('hide', !ok.has(+el.dataset.id)));
    $('#count').textContent = `Showing ${ok.size} ${active === 'All' ? 'photos' : active.toLowerCase() + ' photos'}`;
}
$('#filters').addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; active = b.dataset.c; renderFilters(); applyFilter() });

/* lightbox */
let cur = 0, last = null;
const lb = $('#lb');
function show(id) {
    const list = visible(); cur = list.findIndex(d => d.id === id); const d = list[cur];
    $('#lbimg').style.setProperty('--r', `${d.w}/${d.h}`);
    $('#lbimg').innerHTML = scene(d);
    $('#lbt').textContent = d.t; $('#lbm').textContent = `${d.c} · ${d.m}`;
    $('#lbn').textContent = `${cur + 1} / ${list.length}`;
}
function step(n) { const list = visible(); show(list[(cur + n + list.length) % list.length].id) }
function open(id) { last = document.activeElement; show(id); lb.classList.add('open'); document.body.style.overflow = 'hidden'; $('#lbx').focus() }
function close() { lb.classList.remove('open'); document.body.style.overflow = ''; if (last) last.focus() }
$('#gallery').addEventListener('click', e => { const f = e.target.closest('.item'); if (f) open(+f.dataset.id) });
$('#lbx').onclick = close; $('#prev').onclick = () => step(-1); $('#next').onclick = () => step(1);
lb.addEventListener('click', e => { if (e.target === lb || e.target.classList.contains('lb-stage')) close() });
document.addEventListener('keydown', e => { if (!lb.classList.contains('open')) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1) });

/* theme */
const root = document.documentElement, mb = $('#mode');
function setTheme(t) { root.setAttribute('data-theme', t); mb.textContent = t === 'dark' ? 'Light mode' : 'Dark mode' }
mb.onclick = () => setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
if (matchMedia('(prefers-color-scheme: dark)').matches) setTheme('dark');

renderFilters(); renderGallery(); applyFilter();