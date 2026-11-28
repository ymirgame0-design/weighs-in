import { verdict, peers, byWorth } from './verdict.js';
import { storeLink, isSearchLink } from './links.js';

// The deals are the bulk of the site, so they are not in the first load: this module paints the shell, then calls
// for them. That keeps the first load to the code that draws, and the board appears one tick later.
const { DEALS, SOURCES, CHECKED_AT } = await import('./data.js');

// Every deal gets one verdict, computed once at load against the whole board.
const ALL = DEALS.map((deal) => ({ ...deal, verdict: verdict(deal, DEALS), peers: peers(deal, DEALS) }));

// One row per product, not per listing: the board answers "is this a good price", and a shopper wants the product
// once, at the store that sells it cheapest. The other stores stay on the row as `peers` and are listed in its detail.
const ROWS = [...ALL.reduce((best, deal) => {
  const held = best.get(deal.key);
  if (!held || deal.price < held.price) best.set(deal.key, deal);
  return best;
}, new Map()).values()];

const GRADES = {
  record: { label: 'Record low', blurb: 'Lowest price any store on this board shows for this product' },
  strong: { label: 'Strong', blurb: 'Well under the usual price, and nothing undercuts it' },
  fair: { label: 'Fair', blurb: 'A real markdown, but no second store to prove it' },
  routine: { label: 'Routine', blurb: 'The size of discount this product carries most of the year' },
  inflated: { label: 'Doubtful', blurb: 'The markdown does not survive a second look' },
};

const money = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 });

const state = { q: '', store: '', category: '', minOff: 0, grade: '', sort: 'worth', dir: 1, open: null };

const storeList = [...new Set(ROWS.map((r) => r.store))].sort();
const categoryList = [...new Set(ROWS.map((r) => r.category))].sort();
const gradeList = ['record', 'strong', 'fair', 'routine', 'inflated'].filter((g) => ROWS.some((r) => r.verdict.grade === g));

function filtered() {
  const q = state.q.trim().toLowerCase();
  const rows = ROWS.filter((r) => {
    if (state.store && r.store !== state.store) return false;
    if (state.category && r.category !== state.category) return false;
    if (state.minOff && r.verdict.off < state.minOff) return false;
    if (state.grade && r.verdict.grade !== state.grade) return false;
    if (q && !(r.product.toLowerCase().includes(q) || r.store.toLowerCase().includes(q) || r.category.toLowerCase().includes(q))) return false;
    return true;
  });
  const cmp = {
    worth: byWorth,
    off: (a, b) => b.verdict.off - a.verdict.off,
    price: (a, b) => a.price - b.price,
    product: (a, b) => a.product.localeCompare(b.product),
  }[state.sort];
  return rows.slice().sort((a, b) => cmp(a, b) * state.dir);
}

function gradeChip(grade) {
  return `<span class="grade g-${grade}" title="${GRADES[grade].blurb}">${GRADES[grade].label}</span>`;
}

// The day each price was read, short enough for a column: "28 Nov".
function checkedOn(r) {
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const [, month, day] = CHECKED_AT.slice(0, 10).split('-');
  return `${Number(day)} ${months[Number(month) - 1]}`;
}

// The date the source published the price this deal came from, so the check time is the agent's read, not the source's.
function sourceDate(r) {
  const src = SOURCES.find((s) => s.id === r.source);
  return src ? src.date.slice(8) + ' ' + ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][Number(src.date.slice(5, 7)) - 1] : 'an undated page';
}

function buyCell(r) {
  const href = storeLink(r);
  if (!href) return '<span class="under">-</span>';
  return `<a class="go" href="${href}" target="_blank" rel="noopener">${isSearchLink(r) ? 'Search' : 'Open'}</a>`;
}

function rowHtml(r, i) {
  return `<tr data-id="${r.id}">
    <td class="rank">${i + 1}</td>
    <td><div class="product"><b>${r.product}</b><span class="under">${r.category}</span></div></td>
    <td><div class="product"><b>${r.store}</b>${r.peers.length ? `<span class="under">${r.peers.length + 1} stores</span>` : '<span class="under">1 store</span>'}</div></td>
    <td class="num">${money(r.price)}</td>
    <td class="num strike">${money(r.was)}</td>
    <td class="num">${r.verdict.off ? `<span class="off">-${r.verdict.off}%</span>` : '<span class="under">none</span>'}</td>
    <td>${gradeChip(r.verdict.grade)}</td>
    <td class="num when">${checkedOn(r)}</td>
    <td class="evid">${evidenceCell(r)}</td>
    <td>${buyCell(r)}</td>
  </tr>`;
}

// The three numbers a shopper wants before reading a single row: what survived a second look, what the best
// markdown on the board is, and what the whole board adds up to in savings.
function statsHtml() {
  const proved = ROWS.filter((r) => r.verdict.grade === 'record' || r.verdict.grade === 'strong');
  const calls = ROWS.filter((r) => r.verdict.grade === 'routine' || r.verdict.grade === 'inflated');
  const best = ROWS.reduce((top, r) => (r.verdict.off > top.verdict.off ? r : top), ROWS[0]);
  const total = ROWS.reduce((sum, r) => sum + Math.max(0, r.was - r.price), 0);
  const multi = ROWS.filter((r) => r.peers.length).length;
  return `<div class="stats">
    <div class="stat"><b>${proved.length}</b><span>markdowns that hold up</span></div>
    <div class="stat"><b>${calls.length}</b><span>called a routine or doubtful sale</span></div>
    <div class="stat"><b>${best.verdict.off}%</b><span>deepest cut, ${best.product}</span></div>
    <div class="stat"><b>${money(total)}</b><span>off the usual price, all told</span></div>
    <div class="stat"><b>${multi}</b><span>products a second store also prices</span></div>
  </div>`;
}

// The evidence cell: the verdict's own sentence, plus the two facts a shopper can act on without opening the row,
// which source showed this price and how many dollars are actually gone.
function evidenceCell(r) {
  const src = SOURCES.find((s) => s.id === r.source);
  const saved = Math.max(0, r.was - r.price);
  return `<span class="evtext">${r.verdict.evidence}</span>
    <span class="evmeta"><span class="src">${src ? src.short : r.source}</span>${saved ? `<span class="save">save ${money(saved)}</span>` : '<span class="save zero">no markdown</span>'}</span>`;
}

function boardHtml(rows) {
  if (!rows.length) {
    return `<div class="empty"><h2>No deals match those filters</h2>
      <p>Every deal here was read from a retailer page on ${CHECKED_AT.slice(0, 10)}. Narrow the filters, or clear them to see all ${ROWS.length}.</p>
      <button class="primary" data-clear>Clear filters</button></div>`;
  }
  return `<div class="scroller"><table class="board">
    <caption>${rows.length} of ${ROWS.length} products, ranked by whether the markdown holds up. ${DEALS.length} listings from ${storeList.length} stores were folded to the cheapest store per product.</caption>
    <thead><tr>
      <th class="rank">#</th>
      <th><button data-sort="product">Deal<span class="caret"></span></button></th>
      <th>Store</th>
      <th class="num"><button data-sort="price">Price<span class="caret"></span></button></th>
      <th class="num">Usual</th>
      <th class="num"><button data-sort="off">Off<span class="caret"></span></button></th>
      <th><button data-sort="worth">Verdict<span class="caret"></span></button></th>
      <th class="num">Checked</th>
      <th>Why</th>
      <th>Buy</th>
    </tr></thead>
    <tbody>${rows.map(rowHtml).join('')}</tbody>
  </table></div>`;
}

function detailHtml(r) {
  const p = r.peers;
  const href = storeLink(r);
  return `<div class="detail-top">
      <div><span class="eyebrow">${r.category} · ${r.store}</span>
        <h2>${r.product}</h2>
        <p class="under">${r.verdict.evidence}</p></div>
      <button class="dismiss" data-close>Close</button>
    </div>
    <div class="block">
      <h3>The price, as published</h3>
      <div class="ledger">
        <div><dt>Now</dt><dd>${money(r.price)}</dd></div>
        <div><dt>Usual</dt><dd>${money(r.was)}</dd></div>
        <div><dt>Saving</dt><dd class="up">${money(r.was - r.price)}</dd></div>
        <div><dt>Off</dt><dd>${r.verdict.off}%</dd></div>
        <div class="total"><dt>Verdict</dt><dd>${GRADES[r.verdict.grade].label}</dd></div>
      </div>
      <p class="under">${GRADES[r.verdict.grade].blurb}. Checked ${checkedOn(r)}: this price was read from the source below at ${CHECKED_AT.slice(11, 16)} UTC, from a page it published ${sourceDate(r)}.</p>
      ${href ? `<p><a class="cta" href="${href}" target="_blank" rel="noopener">${isSearchLink(r) ? `Search ${r.product} at ${r.store}` : `Open ${r.store}`}</a></p>
        <p class="under">Links to ${r.store}'s own search for this product: the deals sources named the store and the price, not a product page address, so no product page is invented here.</p>` : ''}
    </div>
    <div class="block">
      <h3>${p.length ? `Same product at ${p.length + 1} stores` : 'Sold at one store only'}</h3>
      ${p.length ? `<div class="peers">
        ${[{ store: r.store, price: r.price, was: r.was, self: true }, ...p].map((x) => `<div class="peer">
          <span class="peer-name">${x.store}${x.self ? ' (here)' : ''}</span>
          <b>${money(x.price)}</b><span class="under">was ${money(x.was)}</span></div>`).join('')}
      </div>` : `<p class="under">No other store here carries this exact product, so there is no live price to check the usual price against. The verdict falls back to the markdown itself.</p>`}
    </div>
    <div class="block">
      <h3>Source</h3>
      <p class="under">${(SOURCES.find((s) => s.id === r.source) || {}).name || r.source}${r.note ? ' — ' + r.note : ''}</p>
    </div>`;
}

function draw() {
  const rows = filtered();
  document.getElementById('board').innerHTML = statsHtml() + boardHtml(rows);
  document.getElementById('tally').textContent = `${rows.length} of ${ROWS.length}`;
  document.querySelectorAll('[data-grade]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.grade === state.grade)));
  document.querySelectorAll('.board th button').forEach((b) => {
    const on = b.dataset.sort === state.sort;
    b.classList.toggle('sorted', on);
    b.querySelector('.caret').textContent = on ? (state.dir === 1 ? ' ↓' : ' ↑') : '';
  });
}

function openDetail(id) {
  const r = ROWS.find((x) => x.id === id);
  if (!r) return;
  state.open = id;
  const dlg = document.getElementById('detail');
  dlg.innerHTML = detailHtml(r);
  dlg.showModal();
}

function boot() {
  document.getElementById('store').innerHTML =
    `<option value="">All stores</option>${storeList.map((s) => `<option value="${s}">${s}</option>`).join('')}`;
  document.getElementById('category').innerHTML =
    `<option value="">All categories</option>${categoryList.map((c) => `<option value="${c}">${c}</option>`).join('')}`;
  document.getElementById('grades').innerHTML = gradeList
    .map((g) => `<button class="tab" data-grade="${g}">${GRADES[g].label}</button>`).join('');

  document.getElementById('q').addEventListener('input', (e) => { state.q = e.target.value; draw(); });
  document.getElementById('store').addEventListener('change', (e) => { state.store = e.target.value; draw(); });
  document.getElementById('category').addEventListener('change', (e) => { state.category = e.target.value; draw(); });
  document.getElementById('minOff').addEventListener('change', (e) => { state.minOff = Number(e.target.value); draw(); });
  document.getElementById('grades').addEventListener('click', (e) => {
    const b = e.target.closest('[data-grade]');
    if (!b) return;
    state.grade = state.grade === b.dataset.grade ? '' : b.dataset.grade;
    draw();
  });
  document.getElementById('board').addEventListener('click', (e) => {
    const th = e.target.closest('[data-sort]');
    if (th) {
      const key = th.dataset.sort;
      state.dir = state.sort === key ? -state.dir : 1;
      state.sort = key;
      draw();
      return;
    }
    if (e.target.closest('[data-clear]')) {
      state.q = ''; state.store = ''; state.category = ''; state.minOff = 0; state.grade = '';
      document.getElementById('q').value = '';
      document.getElementById('store').value = '';
      document.getElementById('category').value = '';
      document.getElementById('minOff').value = '0';
      draw();
      return;
    }
    if (e.target.closest('a.go')) return;
    const tr = e.target.closest('tr[data-id]');
    if (tr) openDetail(tr.dataset.id);
  });
  document.getElementById('detail').addEventListener('click', (e) => {
    if (e.target.closest('[data-close]') || e.target.id === 'detail') document.getElementById('detail').close();
  });

  document.getElementById('sources').innerHTML =
    `${DEALS.length} listings from ${SOURCES.length} sources, read ${CHECKED_AT.slice(0, 10)}`;
  draw();
}

boot();
