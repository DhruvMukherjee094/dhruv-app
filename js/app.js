const STORAGE_KEY = 'split-with-friends-v1';
const app = document.querySelector('#app');
let trips = loadTrips();
let activeTripId = new URLSearchParams(location.search).get('trip') || trips[0]?.id || null;
let view = activeTripId && getTrip(activeTripId) ? 'home' : 'create';
let draftTripName = '';
let toastTimer;

function loadTrips() {
  try { const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); return Array.isArray(data) ? data : []; }
  catch { return []; }
}
function save() { localStorage.setItem(STORAGE_KEY, JSON.stringify(trips)); }
function getTrip(id = activeTripId) { return trips.find(t => t.id === id); }
function escapeHTML(value) { return String(value ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch])); }
function money(value) { return '₹' + Math.round(value).toLocaleString('en-IN'); }
function initials(name) { return name.trim().split(/\s+/).slice(0, 2).map(part => part[0] || '').join('').toUpperCase(); }
function avatar(name, index = 0) { return `<span class="avatar ${['', 'alt', 'third', 'fourth'][index % 4]}">${escapeHTML(initials(name))}</span>`; }
function setView(next) { view = next; render(); window.scrollTo(0, 0); }
function showToast(message) {
  document.querySelector('.toast')?.remove();
  const node = document.createElement('div'); node.className = 'toast'; node.role = 'status'; node.textContent = message;
  document.body.append(node); clearTimeout(toastTimer); toastTimer = setTimeout(() => node.remove(), 2800);
}
function backButton() { return `<button class="icon-button" data-action="back" aria-label="Go back">‹</button>`; }
function header(title, back = true) { return `<header class="topbar">${back ? backButton() : `<span class="brand">✦ &nbsp;Split with friends</span>`}<div class="top-title">${escapeHTML(title)}</div></header>`; }

function render() {
  const trip = getTrip();
  if (view !== 'create' && !trip) view = 'create';
  if (view === 'create') return renderCreate();
  if (view === 'expense') return renderExpense(trip);
  if (view === 'settle') return renderSettle(trip);
  return renderHome(trip);
}

function renderCreate() {
  const trip = getTrip();
  app.innerHTML = `${header('New trip', !!trip)}
    <p class="eyebrow">START A SHARED TAB FOR THE GROUP</p><h1>Where are you going?</h1>
    <p class="intro">Create a trip, add your friends, and keep the shared costs in one place.</p>
    <form id="create-form">
      <div class="field"><label for="trip-name">Trip name</label><input class="input" id="trip-name" name="name" maxlength="60" placeholder="e.g. Goa long weekend" required value="${escapeHTML(trip?.name || draftTripName)}"></div>
      <div class="field"><label for="friend-name">Add friends</label><div class="member-row" style="padding:0;border:0;gap:8px"><input class="input" id="friend-name" placeholder="Add a friend's name" maxlength="40"><button class="button secondary compact" type="button" data-action="add-friend">Add</button></div><div class="small-note">Add at least one friend. Names can be changed later.</div></div>
      <div class="section-heading"><h2>People in this trip</h2><span class="count">${trip?.members.length || 0} added</span></div>
      <div class="member-list" id="draft-members">${(trip?.members || []).map((m, i) => `<div class="member-row">${avatar(m.name, i)}<span class="member-name">${escapeHTML(m.name)}</span><button class="remove" type="button" data-action="remove-member" data-id="${escapeHTML(m.id)}" aria-label="Remove ${escapeHTML(m.name)}">×</button></div>`).join('') || `<div class="empty"><div class="empty-art">♧</div><h2>Your group starts here</h2><p>Add your friends to start a shared trip tab.</p></div>`}</div>
      <div class="notice">This trip is saved <strong>only in this browser</strong> for now. Other phones won’t see it yet.</div>
      <div class="dock"><button class="button primary" type="submit">${trip ? 'Save trip' : 'Create trip'}</button></div>
    </form>`;
}

function getBalances(trip) {
  const net = Object.fromEntries(trip.members.map(m => [m.id, 0]));
  for (const expense of trip.expenses) {
    const count = expense.split.length;
    if (!count) continue;
    const base = Math.floor(expense.amount / count), extra = expense.amount % count;
    expense.split.forEach((id, index) => { if (id in net) net[id] -= base + (index < extra ? 1 : 0); });
    if (expense.payer in net) net[expense.payer] += expense.amount;
  }
  for (const payment of trip.payments) {
    if (payment.from in net) net[payment.from] += payment.amount;
    if (payment.to in net) net[payment.to] -= payment.amount;
  }
  return net;
}
function suggestedPayments(trip) {
  const net = getBalances(trip);
  const debtors = trip.members.map(m => ({ id: m.id, amount: -net[m.id] })).filter(x => x.amount > 0).sort((a,b) => b.amount-a.amount);
  const creditors = trip.members.map(m => ({ id: m.id, amount: net[m.id] })).filter(x => x.amount > 0).sort((a,b) => b.amount-a.amount);
  const list = []; let i = 0, j = 0;
  while (i < debtors.length && j < creditors.length) {
    const amount = Math.min(debtors[i].amount, creditors[j].amount);
    if (amount) list.push({ from: debtors[i].id, to: creditors[j].id, amount });
    debtors[i].amount -= amount; creditors[j].amount -= amount;
    if (!debtors[i].amount) i++; if (!creditors[j].amount) j++;
  }
  return list;
}
function renderHome(trip) {
  const spent = trip.expenses.reduce((sum, e) => sum + e.amount, 0);
  const balances = getBalances(trip);
  const balanceRows = trip.members.map((m, i) => {
    const value = balances[m.id] || 0;
    const label = value > 0 ? `Gets back ${money(value)}` : value < 0 ? `Owes ${money(-value)}` : 'All settled';
    return `<div class="member-row">${avatar(m.name, i)}<span class="member-name">${escapeHTML(m.name)}</span><span class="balance-copy ${value > 0 ? 'positive' : value < 0 ? 'negative' : 'neutral'}">${label}</span></div>`;
  }).join('');
  const expenses = [...trip.expenses].reverse().map(e => {
    const payer = trip.members.find(m => m.id === e.payer);
    return `<div class="expense-row"><span class="expense-icon">◉</span><div class="expense-detail"><div class="expense-title">${escapeHTML(e.title)}</div><div class="expense-sub">Paid by ${escapeHTML(payer?.name || 'Unknown')}</div></div><span class="expense-amount">${money(e.amount)}</span></div>`;
  }).join('');
  app.innerHTML = `${header(trip.name, false)}
    <div class="topbar" style="margin-top:-18px"><span class="count">${trip.members.length} ${trip.members.length === 1 ? 'person' : 'people'} · saved on this browser</span><button class="text-button" data-action="new-trip">＋ New trip</button></div>
    <section class="summary-card" aria-label="Trip totals"><div><div class="summary-label">TOTAL SPENT</div><div class="summary-value">${money(spent)}</div></div><div class="summary-divider"></div><div><div class="summary-label">EQUAL SPLIT</div><div class="summary-value positive" style="font-size:20px">${trip.members.length ? money(Math.floor(spent / trip.members.length)) : money(0)}</div><div class="summary-note">per person, overall</div></div></section>
    ${trip.expenses.length ? '' : `<div class="notice">No expenses yet. Add the first one and the balances will appear here.</div>`}
    <section class="section"><div class="section-heading"><h2>Balances</h2><button data-action="settle">Settle up →</button></div><div class="member-list">${balanceRows || '<div class="empty">Add people to this trip.</div>'}</div></section>
    <section class="section"><div class="section-heading"><h2>Recent expenses</h2><span class="count">${trip.expenses.length}</span></div>${expenses ? `<div class="expense-list">${expenses}</div>` : `<div class="card empty"><div class="empty-art">▤</div><h2>The trip tab starts here</h2><p>Add the first expense and we’ll split it across your friends.</p><button class="button primary" data-action="add-expense">＋ Add first expense</button></div>`}</section>
    ${trip.expenses.length ? `<div class="dock"><button class="button primary" data-action="add-expense">＋ Add expense</button></div>` : ''}
    <p class="small-note" style="text-align:center;margin-top:12px">Data stays in this browser. Sharing across phones comes later.</p>`;
}

function renderExpense(trip) {
  const first = trip.members[0]?.id;
  const memberRows = trip.members.map((m, i) => `<label class="member-row"><span>${avatar(m.name, i)}</span><span class="member-name">${escapeHTML(m.name)}</span><input class="check payer-check" type="radio" name="payer" value="${m.id}" ${m.id === first ? 'checked' : ''} aria-label="${escapeHTML(m.name)} paid"></label>`).join('');
  const splitRows = trip.members.map((m, i) => `<label class="member-row"><span>${avatar(m.name, i)}</span><span class="member-name">${escapeHTML(m.name)}</span><input class="check split-check" type="checkbox" value="${m.id}" checked aria-label="Split with ${escapeHTML(m.name)}"></label>`).join('');
  app.innerHTML = `${header('Add expense')}
    <p class="eyebrow">RECORD A SHARED COST</p><h1>Add expense</h1><p class="intro">Choose who paid and who shared it. We’ll split the whole rupees equally.</p>
    <form id="expense-form">
      <div class="field"><label for="expense-title">What was it for?</label><input class="input" id="expense-title" name="title" maxlength="80" placeholder="e.g. Dinner, taxi, stay" required></div>
      <div class="field"><label for="expense-amount">Amount</label><div class="amount-input-wrap"><span class="rupee">₹</span><input id="expense-amount" name="amount" type="number" inputmode="numeric" min="1" step="1" placeholder="0" required aria-label="Amount in whole rupees"></div></div>
      <section class="section"><div class="section-heading"><h2>Paid by</h2></div><div class="member-list">${memberRows}</div></section>
      <section class="section"><div class="section-heading"><h2>Split between</h2><button type="button" data-action="toggle-all">Everyone</button></div><div class="member-list">${splitRows}</div><div class="notice" id="split-preview">Select people to preview their equal share.</div></section>
      <div class="dock"><button class="button primary" type="submit">Save expense</button></div>
    </form>`;
  updateSharePreview();
}
function updateSharePreview() {
  const amount = Number(document.querySelector('#expense-amount')?.value || 0);
  const selected = [...document.querySelectorAll('.split-check:checked')];
  const preview = document.querySelector('#split-preview');
  if (preview) preview.textContent = selected.length && amount > 0 ? `Equal share: ${money(Math.floor(amount / selected.length))} each; the remaining whole rupees are shared one by one.` : 'Select people to preview their equal share.';
}

function renderSettle(trip) {
  const suggestions = suggestedPayments(trip);
  const names = Object.fromEntries(trip.members.map(m => [m.id, m.name]));
  const rows = suggestions.map(p => `<div class="settle-row"><div class="transfer-line">${avatar(names[p.from] || '?', trip.members.findIndex(m => m.id === p.from))}<span>${escapeHTML(names[p.from])} pays</span><span>→</span>${avatar(names[p.to] || '?', trip.members.findIndex(m => m.id === p.to))}<span>${escapeHTML(names[p.to])}</span><span class="transfer-amount">${money(p.amount)}</span></div><button class="button secondary" data-action="mark-paid" data-from="${p.from}" data-to="${p.to}" data-amount="${p.amount}">Mark as paid</button></div>`).join('');
  app.innerHTML = `${header('Settle up')}<p class="eyebrow">A FEW PAYMENTS AND EVERYONE IS EVEN</p><h1>Settle up</h1><p class="intro">Suggested payments clear the group’s balances with as few transfers as possible.</p>
    <div class="notice">${trip.members.length} people · ${suggestions.length} suggested ${suggestions.length === 1 ? 'payment' : 'payments'}</div>
    ${suggestions.length ? `<div class="payment-list">${rows}</div>` : `<div class="card empty"><div class="empty-art">✓</div><h2>All settled — everyone is even</h2><p>Nothing left to pay. Your group’s tab is looking tidy.</p></div>`}
    <section class="section card"><h2>How this is calculated</h2><p class="small-note">We total what each person paid, subtract their equal share of expenses, then match people who owe money with people who are owed. Marking a payment as paid records an offline transfer; it doesn’t move money.</p></section>`;
}

app.addEventListener('click', event => {
  const button = event.target.closest('[data-action]'); if (!button) return;
  const action = button.dataset.action, trip = getTrip();
  if (action === 'back') setView(view === 'expense' || view === 'settle' ? 'home' : 'home');
  if (action === 'add-friend') addFriend();
  if (action === 'remove-member') { trip.members = trip.members.filter(m => m.id !== button.dataset.id); save(); render(); }
  if (action === 'edit-trip') setView('create');
  if (action === 'new-trip') { activeTripId = crypto.randomUUID(); trips.push({ id: activeTripId, name: '', members: [], expenses: [], payments: [], createdAt: Date.now() }); draftTripName = ''; save(); history.replaceState({}, '', location.pathname); setView('create'); }
  if (action === 'add-expense') setView('expense');
  if (action === 'settle') setView('settle');
  if (action === 'toggle-all') { const checks = [...document.querySelectorAll('.split-check')], all = checks.every(c => c.checked); checks.forEach(c => c.checked = !all); updateSharePreview(); }
  if (action === 'mark-paid') {
    trip.payments.push({ id: crypto.randomUUID(), from: button.dataset.from, to: button.dataset.to, amount: Number(button.dataset.amount), createdAt: Date.now() });
    save(); renderSettle(trip); showToast('Lovely! One less thing between the group and total peace.');
  }
});
function addFriend() {
  const input = document.querySelector('#friend-name'), name = input?.value.trim();
  if (!name) { input?.focus(); return; }
  if (name.toLocaleLowerCase() === 'you' || getTrip()?.members.some(m => m.name.toLocaleLowerCase() === name.toLocaleLowerCase())) { showToast('That name is already in this trip.'); return; }
  if (!getTrip()) { activeTripId = crypto.randomUUID(); trips.push({ id: activeTripId, name: '', members: [], expenses: [], payments: [], createdAt: Date.now() }); }
  getTrip().members.push({ id: crypto.randomUUID(), name }); save(); renderCreate(); document.querySelector('#friend-name')?.focus();
}
app.addEventListener('input', event => { if (event.target.id === 'expense-amount') updateSharePreview(); if (event.target.id === 'trip-name') draftTripName = event.target.value; });
app.addEventListener('change', event => { if (event.target.matches('.split-check')) updateSharePreview(); });
app.addEventListener('submit', event => {
  event.preventDefault();
  if (event.target.id === 'create-form') {
    const name = new FormData(event.target).get('name').trim();
    if (!name || !getTrip()?.members.length) { showToast('Add a trip name and at least one friend first.'); return; }
    const trip = getTrip(); trip.name = name; draftTripName = ''; save(); history.replaceState({}, '', `${location.pathname}?trip=${encodeURIComponent(trip.id)}`); setView('home');
  }
  if (event.target.id === 'expense-form') {
    const form = new FormData(event.target), title = String(form.get('title') || '').trim(), amount = Number(form.get('amount'));
    const payer = form.get('payer'), split = [...document.querySelectorAll('.split-check:checked')].map(c => c.value);
    if (!title || !Number.isSafeInteger(amount) || amount <= 0 || !payer || !split.length) { showToast('Add a description, whole rupee amount, payer, and at least one person to split with.'); return; }
    const trip = getTrip(); trip.expenses.push({ id: crypto.randomUUID(), title, amount, payer, split, createdAt: Date.now() }); save(); setView('home');
  }
});

render();
