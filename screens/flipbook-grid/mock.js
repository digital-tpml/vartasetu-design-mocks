/* mock.js — MOCK-ONLY for the all-pages grid (F3). Not production.
   The real Grid.tsx maps magazine.pages → <img src={p.thumb}>. The page scans
   are gated (edge authorizer 403s a guest), so this builds 64 page-shaped
   placeholder thumbs with the real page numbers; page 1 uses the real cover. */

const TOTAL = 64;
const CURRENT = 11; // 0-based → page 12 highlighted (a plausible resume point)

// A light "paper" page placeholder as an SVG data-URI. `kind` varies the layout
// so the grid reads like a real magazine, not 64 identical tiles.
function pageSVG(n, kind) {
  const paper = '#FAF5EC', line = '#DED0B8', line2 = '#E8DCCB', band = '#7A1320', photo = '#CBB9A0';
  const lines = (x, y, w, gap, count) => Array.from({ length: count },
    (_, i) => `<rect x="${x}" y="${y + i * gap}" width="${w}" height="3.4" rx="1.5" fill="${i % 7 === 6 ? line2 : line}"/>`).join('');
  let body = '';
  if (kind === 0) { // text page — two columns
    body = `${lines(16, 46, 78, 9, 20)}${lines(116, 46, 78, 9, 20)}`;
  } else if (kind === 1) { // photo top, text below
    body = `<rect x="16" y="42" width="178" height="96" rx="2" fill="${photo}"/>${lines(16, 150, 84, 9, 12)}${lines(110, 150, 84, 9, 12)}`;
  } else { // feature — title + inset photo
    body = `<rect x="16" y="42" width="178" height="12" rx="2" fill="${band}" opacity=".85"/>${lines(16, 66, 110, 9, 9)}<rect x="134" y="66" width="60" height="78" rx="2" fill="${photo}"/>${lines(16, 150, 178, 9, 11)}`;
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 280">`
    + `<rect width="210" height="280" fill="${paper}"/>`
    + `<rect x="0" y="0" width="210" height="26" fill="${band}"/>`
    + `<text x="12" y="18" font-family="serif" font-size="13" fill="#F6E9DC" font-weight="700">ಸುಧಾ</text>`
    + `<text x="198" y="18" text-anchor="end" font-family="sans-serif" font-size="11" fill="#F6E9DC" opacity=".85">${n}</text>`
    + body + `</svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

function buildGrid() {
  const body = document.getElementById('gridBody');
  const frag = document.createDocumentFragment();
  for (let i = 0; i < TOTAL; i++) {
    const n = i + 1;
    const cell = document.createElement('button');
    cell.className = 'grid-cell' + (i === CURRENT ? ' is-current' : '');
    const img = document.createElement('img');
    img.loading = 'lazy';
    img.alt = 'ಪುಟ ' + n;
    img.src = i === 0 ? 'img/cover.jpg' : pageSVG(n, (i + 2) % 3 === 0 ? 2 : (i % 3));
    const num = document.createElement('span');
    num.textContent = n;
    cell.append(img, num);
    cell.onclick = () => { location.href = '../flipbook-reader/'; };
    frag.appendChild(cell);
  }
  body.appendChild(frag);
}

function setTheme(mode) {
  document.querySelectorAll('.mockbar [data-theme]').forEach((b) =>
    b.classList.toggle('on', b.dataset.theme === mode));
  const root = document.documentElement;
  if (mode === 'system') root.removeAttribute('data-theme');
  else root.setAttribute('data-theme', mode);
}

buildGrid();
