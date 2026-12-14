import { BROKER, LISTINGS } from "./listings.js";
import { loadListings } from "./sheet.js";

const NEW_WITHIN_DAYS = 2;

const BUDGETS = [
  { id: "rent-u15", kind: "rent", test: (price) => price <= 15000 },
  { id: "rent-15-25", kind: "rent", test: (price) => price >= 15000 && price <= 25000 },
  { id: "rent-25-40", kind: "rent", test: (price) => price > 25000 && price <= 40000 },
  { id: "rent-40-60", kind: "rent", test: (price) => price > 40000 && price <= 60000 },
  { id: "rent-60p", kind: "rent", test: (price) => price > 60000 },
  { id: "buy-u80", kind: "sale", test: (price) => price < 8000000 },
  { id: "buy-80-130", kind: "sale", test: (price) => price >= 8000000 && price <= 13000000 },
  { id: "buy-130-180", kind: "sale", test: (price) => price > 13000000 && price <= 18000000 },
  { id: "buy-180-250", kind: "sale", test: (price) => price > 18000000 && price <= 25000000 },
  { id: "buy-250p", kind: "sale", test: (price) => price > 25000000 },
];

const ICON = `<svg class="icon" viewBox="0 0 72 72" aria-hidden="true" focusable="false">
  <path d="M10 32 L36 12 L62 32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M16 30.5 V58 H56 V30.5" fill="none" stroke="currentColor" stroke-width="2.4"/>
  <path d="M31 58 V42 H41 V58" fill="none" stroke="currentColor" stroke-width="2.4"/>
  <path d="M22 36 H29 V43 H22 Z M43 36 H50 V43 H43 Z" fill="currentColor"/>
</svg>`;

const WA_ICON = `<svg class="btn-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.34 4.94L2 22l5.39-1.4a10.1 10.1 0 0 0 4.65 1.12h.01c5.46 0 9.89-4.4 9.89-9.84C21.94 6.4 17.5 2 12.04 2zm5.76 14.06c-.24.68-1.4 1.3-1.94 1.38-.5.07-1.12.1-1.81-.11-.41-.13-.95-.31-1.64-.61-2.88-1.25-4.76-4.15-4.9-4.34-.14-.2-1.16-1.54-1.16-2.94s.73-2.08 1-2.37c.24-.26.64-.38 1.02-.38.12 0 .23 0 .33.01.3.01.45.03.65.5.24.58.82 2 .89 2.15.07.14.12.32.02.5-.09.2-.14.32-.28.49-.14.17-.29.37-.42.5-.14.14-.28.29-.12.55.16.26.7 1.16 1.51 1.88 1.04.92 1.91 1.21 2.2 1.35.28.14.45.12.62-.07.17-.2.7-.82.89-1.1.19-.29.38-.24.64-.14.26.09 1.66.78 1.94.92.29.15.48.21.55.33.07.12.07.7-.17 1.38z"/></svg>`;

const SHARE_ICON = `<svg class="btn-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M12 4v10M8 8l4-4 4 4M6 14v5h12v-5"/></svg>`;

const state = {
  for: "all",
  area: "",
  bhk: "",
  budget: "any",
  furnishing: "",
  q: "",
  sort: "newest",
  id: "",
};

let listings = [];
let sourceInfo = { source: "local" };
let enquiryDirty = false;
let openedFromList = false;
let booted = false;
let lastMode = null;
let toastTimer = 0;
let searchTimer = 0;
let keyboardNav = false;

function esc(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function norm(value) {
  return String(value ?? "")
    .toLowerCase()
    .replace(/[–—-]/g, "-")
    .replace(/\s+/g, " ")
    .trim();
}

function formatInr(amount) {
  return new Intl.NumberFormat("en-IN").format(amount);
}

function formatWaNumber(digits) {
  const clean = String(digits ?? "").replace(/\D/g, "");
  if (clean.length === 12 && clean.startsWith("91")) {
    return `+91 ${clean.slice(2, 7)} ${clean.slice(7)}`;
  }
  return clean ? `+${clean}` : "";
}

function waLink(message) {
  const number = String(BROKER.whatsappNumber ?? "").replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

function safeHttpUrl(value) {
  try {
    const url = new URL(String(value || ""));
    if (url.protocol === "https:" || url.protocol === "http:") return url.toString();
  } catch {
    /* fall through to the placeholder */
  }
  return "https://www.whatsapp.com/channel/YOUR_CHANNEL_ID";
}

function daysSince(iso, now = new Date()) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso || "")) return null;
  const [year, month, day] = iso.split("-").map(Number);
  const posted = new Date(year, month - 1, day);
  if (posted.getFullYear() !== year || posted.getMonth() !== month - 1 || posted.getDate() !== day) return null;
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diff = Math.round((today.getTime() - posted.getTime()) / 86400000);
  return diff < 0 ? 0 : diff;
}

function postedLabel(item) {
  const days = daysSince(item.postedAt);
  if (days == null) return "Date not set";
  if (days === 0) return "Posted today";
  if (days === 1) return "Posted 1 day ago";
  return `Posted ${days} days ago`;
}

function isNew(item) {
  const days = daysSince(item.postedAt);
  return days != null && days <= NEW_WITHIN_DAYS;
}

function ordinal(n) {
  const mod100 = n % 100;
  if (mod100 >= 11 && mod100 <= 13) return `${n}th`;
  const mod10 = n % 10;
  if (mod10 === 1) return `${n}st`;
  if (mod10 === 2) return `${n}nd`;
  if (mod10 === 3) return `${n}rd`;
  return `${n}th`;
}

function floorLabel(item) {
  if (item.floor == null || item.floor === "") return "";
  const floor = Number(item.floor);
  if (!Number.isFinite(floor)) return "";
  if (item.totalFloors) return `${ordinal(floor)} floor of ${item.totalFloors}`;
  return `${ordinal(floor)} floor`;
}

function sqftLabel(item) {
  if (item.sqft == null || item.sqft === "") return "";
  const amount = Number(item.sqft);
  if (!Number.isFinite(amount)) return "";
  const kind = item.areaType === "built-up" ? " built-up" : item.areaType === "carpet" ? " carpet" : "";
  return `${formatInr(amount)} sq ft${kind}`;
}

function furnishingLabel(item) {
  if (item.furnishing === "semi") return "Semi-furnished";
  if (item.furnishing === "furnished") return "Furnished";
  if (item.furnishing === "unfurnished") return "Unfurnished";
  return "";
}

function priceLabel(item) {
  if (item.priceInr == null) return item.intent === "rent" ? "Rent on request" : "Price on request";
  let text;
  if (item.intent === "rent") {
    text = `₹${formatInr(item.priceInr)}/month`;
  } else if (item.priceInr >= 10000000) {
    text = `₹${(item.priceInr / 10000000).toFixed(2).replace(/\.00$/, "")} Cr`;
  } else if (item.priceInr >= 100000) {
    text = `₹${(item.priceInr / 100000).toFixed(2).replace(/\.00$/, "")} Lakh`;
  } else {
    text = `₹${formatInr(item.priceInr)}`;
  }
  if (item.negotiable) text += " (negotiable)";
  return text;
}

function depositLabel(item) {
  if (item.depositInr == null) return "";
  return `₹${formatInr(item.depositInr)}`;
}

function dealWord(intent) {
  return intent === "sale" ? "sale" : "rent";
}

function interestMessage(item) {
  return `Hi, I'm interested in the ${item.bhk} BHK for ${dealWord(item.intent)} at ${item.place} (ID ${item.id}). Is it still available?`;
}

function enquiryMessage(fields) {
  const home = fields.bhk === "4plus" ? "4+ BHK" : fields.bhk ? `${fields.bhk} BHK` : "home";
  let opening = `Hi, I'm looking for a ${home} for ${dealWord(fields.intent)}`;
  if (fields.area.trim()) opening += ` in ${fields.area.trim()}`;
  opening += ".";
  const parts = [opening];
  if (fields.budget.trim()) parts.push(`My budget is ${fields.budget.trim()}.`);
  if (fields.note.trim()) {
    const note = fields.note.trim();
    parts.push(/[.!?]$/.test(note) ? note : `${note}.`);
  }
  parts.push("Please share what you have.");
  return parts.join(" ");
}

function haystack(item) {
  return norm(
    [
      item.id,
      item.locality,
      item.place,
      item.address,
      item.parking,
      item.lift,
      item.note,
      item.areaType,
      furnishingLabel(item),
      `${item.bhk} bhk`,
      ...(item.highlights || []),
    ].join(" "),
  );
}

function matchesBudget(item, budgetId) {
  if (!budgetId || budgetId === "any") return true;
  const band = BUDGETS.find((entry) => entry.id === budgetId);
  if (!band) return true;
  if (item.intent !== band.kind) return false;
  if (item.priceInr == null) return false;
  return band.test(item.priceInr);
}

function matches(item) {
  if (state.for === "rent" && item.intent !== "rent") return false;
  if (state.for === "buy" && item.intent !== "sale") return false;
  if (state.area && item.locality !== state.area) return false;
  if (state.bhk === "4plus") {
    if (item.bhk < 4) return false;
  } else if (state.bhk && item.bhk !== Number(state.bhk)) {
    return false;
  }
  if (state.furnishing && item.furnishing !== state.furnishing) return false;
  if (!matchesBudget(item, state.budget)) return false;
  const query = norm(state.q);
  if (query && !haystack(item).includes(query)) return false;
  return true;
}

function postedRank(item) {
  const days = daysSince(item.postedAt);
  return days == null ? 99999 : days;
}

function sortListings(items, sort, intentFilter) {
  const byNewest = (a, b) => postedRank(a) - postedRank(b) || a.id.localeCompare(b.id);
  const byPrice = (direction) => (a, b) => {
    if (a.priceInr == null && b.priceInr == null) return a.id.localeCompare(b.id);
    if (a.priceInr == null) return 1;
    if (b.priceInr == null) return -1;
    if (a.priceInr !== b.priceInr) return direction * (a.priceInr - b.priceInr);
    return a.id.localeCompare(b.id);
  };
  if (sort === "newest") return { grouped: false, items: items.slice().sort(byNewest) };
  const direction = sort === "price-high" ? -1 : 1;
  const priced = byPrice(direction);
  if (intentFilter === "all") {
    const rent = items.filter((item) => item.intent === "rent").sort(priced);
    const sale = items.filter((item) => item.intent === "sale").sort(priced);
    if (rent.length && sale.length) return { grouped: true, rent, sale };
    return { grouped: false, items: rent.length ? rent : sale };
  }
  return { grouped: false, items: items.slice().sort(priced) };
}

function buildHash(next) {
  const params = new URLSearchParams();
  if (next.for === "rent" || next.for === "buy") params.set("for", next.for);
  if (next.area) params.set("area", next.area);
  if (next.bhk) params.set("bhk", next.bhk);
  if (next.budget && next.budget !== "any") params.set("budget", next.budget);
  if (next.furnishing) params.set("furnishing", next.furnishing);
  const query = (next.q || "").trim();
  if (query) params.set("q", query);
  if (next.sort && next.sort !== "newest") params.set("sort", next.sort);
  if (next.id) params.set("id", next.id);
  return params.toString();
}

function hashUrl(hash) {
  const base = `${location.pathname}${location.search}`;
  return hash ? `${base}#${hash}` : base;
}

function readHash() {
  const raw = location.hash.startsWith("#") ? location.hash.slice(1) : "";
  const params = new URLSearchParams(raw);
  const intent = params.get("for");
  state.for = intent === "rent" ? "rent" : intent === "buy" || intent === "sale" ? "buy" : "all";
  state.area = params.get("area") || "";
  const bhk = params.get("bhk");
  state.bhk = bhk === "1" || bhk === "2" || bhk === "3" || bhk === "4plus" ? bhk : "";
  const budget = params.get("budget");
  state.budget = BUDGETS.some((entry) => entry.id === budget) ? budget : "any";
  const furnishing = params.get("furnishing");
  state.furnishing =
    furnishing === "unfurnished" || furnishing === "semi" || furnishing === "furnished" ? furnishing : "";
  state.q = (params.get("q") || "").slice(0, 80);
  const sort = params.get("sort");
  state.sort = sort === "price-low" || sort === "price-high" ? sort : "newest";
  state.id = (params.get("id") || "").slice(0, 40);
}

function setControl(selector, value) {
  const element = document.querySelector(selector);
  if (element && element.value !== value) element.value = value;
}

function syncControls() {
  for (const input of document.querySelectorAll('input[name="for"]')) {
    input.checked = input.value === state.for;
  }
  setControl("#area", state.area);
  setControl("#bhk", state.bhk);
  setControl("#budget", state.budget);
  setControl("#furnishing", state.furnishing);
  setControl("#sort", state.sort);
  setControl("#q", state.q);
}

function readControls() {
  const selected = document.querySelector('input[name="for"]:checked');
  state.for = selected ? selected.value : "all";
  state.area = document.querySelector("#area").value;
  state.bhk = document.querySelector("#bhk").value;
  state.budget = document.querySelector("#budget").value;
  state.furnishing = document.querySelector("#furnishing").value;
  state.sort = document.querySelector("#sort").value;
  state.q = document.querySelector("#q").value;
}

function filtersActive() {
  return (
    state.for !== "all" ||
    Boolean(state.area) ||
    Boolean(state.bhk) ||
    (state.budget && state.budget !== "any") ||
    Boolean(state.furnishing) ||
    Boolean(state.q.trim()) ||
    state.sort !== "newest"
  );
}

function tone(id) {
  let total = 0;
  for (const char of id) total += char.charCodeAt(0);
  return total % 6;
}

function badgesHtml(item) {
  const badges = [];
  if (isNew(item)) badges.push('<span class="badge badge-new">New</span>');
  if (item.sample) badges.push('<span class="badge badge-sample">Sample</span>');
  if (badges.length === 0) return "";
  return `<div class="badges">${badges.join("")}</div>`;
}

function photoHtml(item) {
  const kind = item.intent === "sale" ? "Sale" : "Rent";
  return `<div class="photo tone-${tone(item.id)}" aria-hidden="true">${ICON}<span class="photo-caption">${esc(item.bhk)} BHK · ${kind}</span></div>`;
}

function cardHtml(item) {
  const sizeFloor = [sqftLabel(item), floorLabel(item)].filter(Boolean).join(" · ");
  const finish = [furnishingLabel(item), item.parking].filter(Boolean).join(" · ");
  const href = esc(buildHash({ ...state, id: item.id }));
  return `<article class="card">
    <a class="card-link" href="#${href}" data-id="${esc(item.id)}">
      <div class="card-media">
        ${photoHtml(item)}
        ${badgesHtml(item)}
      </div>
      <div class="card-body">
        <p class="price">${esc(priceLabel(item))}</p>
        <h2 class="card-title">${esc(item.bhk)} BHK in ${esc(item.locality)}</h2>
        <p class="place">${esc(item.place)}</p>
        ${sizeFloor ? `<p class="meta">${esc(sizeFloor)}</p>` : ""}
        ${finish ? `<p class="meta">${esc(finish)}</p>` : ""}
        <p class="posted">${esc(item.id)} · ${esc(postedLabel(item))}</p>
      </div>
    </a>
  </article>`;
}

function summary(total) {
  if (total === 0) return "No flats match";
  if (total === 1) return "1 flat";
  return `${total} flats`;
}

function emptyHtml() {
  return `<div class="empty">
    <h2>No flats match</h2>
    <p>Try another area or a wider budget.</p>
    <button type="button" class="btn-text" data-clear>Clear filters</button>
    <button type="button" class="btn-text" data-enquiry>Tell us what you need</button>
  </div>`;
}

function renderList() {
  const matched = listings.filter((item) => matches(item));
  const sorted = sortListings(matched, state.sort, state.for);
  const total = sorted.grouped ? sorted.rent.length + sorted.sale.length : sorted.items.length;
  document.querySelector("#count").textContent = summary(total);
  const results = document.querySelector("#results");
  if (total === 0) {
    results.innerHTML = emptyHtml();
    return;
  }
  if (sorted.grouped) {
    results.innerHTML = `<div class="grid">
      <h3 class="group-title">For rent</h3>
      ${sorted.rent.map(cardHtml).join("")}
      <h3 class="group-title">For sale</h3>
      ${sorted.sale.map(cardHtml).join("")}
    </div>`;
    return;
  }
  results.innerHTML = `<div class="grid">${sorted.items.map(cardHtml).join("")}</div>`;
}

function fact(label, value) {
  if (!value) return "";
  const wide = String(value).length > 18 ? " wide" : "";
  return `<div class="${wide.trim()}"><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`;
}

function detailHtml(item) {
  const message = interestMessage(item);
  const href = waLink(message);
  const back = esc(buildHash({ ...state, id: "" }));
  const chips = (item.highlights || [])
    .map((highlight) => `<li>${esc(highlight)}</li>`)
    .join("");
  const facts = [
    fact("Size", sqftLabel(item)),
    fact("Floor", floorLabel(item)),
    fact("Furnishing", furnishingLabel(item)),
    fact("Parking", item.parking),
    fact("Lift", item.lift),
    fact("Deposit", depositLabel(item)),
  ].join("");
  return `<article class="detail">
    <p class="back-row"><a href="#${back}" data-back>Back to listings</a></p>
    <div class="card-media">
      ${photoHtml(item)}
      ${badgesHtml(item)}
    </div>
    <p class="price">${esc(priceLabel(item))}</p>
    <h2 id="detail-title" tabindex="-1">${esc(item.bhk)} BHK for ${dealWord(item.intent)}</h2>
    <p class="address">${esc(item.address)}</p>
    <p class="posted">${esc(item.id)} · ${esc(postedLabel(item))}</p>
    ${item.sample ? `<p class="sample-note">Sample listing for this demo. Not a live property.</p>` : ""}
    <div class="action-bar">
      <a class="btn btn-wa" id="wa-link" href="${esc(href)}" target="_blank" rel="noopener noreferrer">${WA_ICON}Chat on WhatsApp</a>
      <button type="button" class="btn btn-ghost" id="share-btn">${SHARE_ICON}Share</button>
    </div>
    <dl class="facts">${facts}</dl>
    ${chips ? `<ul class="chips">${chips}</ul>` : ""}
    ${item.note ? `<p class="note">${esc(item.note)}</p>` : ""}
    <p class="wa-preview">${esc(message)}</p>
    <p class="fine">Demo chat number ${esc(formatWaNumber(BROKER.whatsappNumber))}. Change whatsappNumber in listings.js.</p>
  </article>`;
}

function missingHtml(id) {
  const back = esc(buildHash({ ...state, id: "" }));
  return `<article class="detail">
    <p class="back-row"><a href="#${back}" data-back>Back to listings</a></p>
    <h2 id="detail-title" tabindex="-1">Listing not found</h2>
    <p>There is no listing with ID ${esc(id)}.</p>
  </article>`;
}

function setTitle(item) {
  document.title = item
    ? `${item.bhk} BHK for ${dealWord(item.intent)} in ${item.locality} · Your Brand Properties`
    : "Your Brand Properties — Flats for rent and sale in Pune";
}

function updateSourceNote() {
  const note = document.querySelector("#source-note");
  if (!note) return;
  note.classList.remove("warn");
  if (sourceInfo.source === "sheet") {
    note.hidden = false;
    note.textContent = "Loaded from your Google Sheet.";
    return;
  }
  if (sourceInfo.source === "fallback") {
    note.hidden = false;
    note.classList.add("warn");
    note.textContent = "Couldn't read the Google Sheet, so these are the built-in demo listings.";
    return;
  }
  note.hidden = true;
  note.textContent = "";
}

function selectedBudgetLabel() {
  const select = document.querySelector("#budget");
  if (!select || select.value === "any") return "";
  return select.selectedOptions[0]?.textContent?.trim() || "";
}

function readEnquiry() {
  return {
    intent: document.querySelector("#need-for").value === "sale" ? "sale" : "rent",
    bhk: document.querySelector("#need-bhk").value,
    area: document.querySelector("#need-area").value,
    budget: document.querySelector("#need-budget").value,
    note: document.querySelector("#need-note").value,
  };
}

function updateEnquiryPreview() {
  const message = enquiryMessage(readEnquiry());
  document.querySelector("#need-preview").textContent = message;
  const link = document.querySelector("#need-link");
  link.href = waLink(message);
}

function syncEnquiryFromFilters() {
  if (enquiryDirty) return;
  if (state.for === "rent" || state.for === "buy") {
    document.querySelector("#need-for").value = state.for === "buy" ? "sale" : "rent";
  }
  setControl("#need-bhk", state.bhk || "");
  setControl("#need-area", state.area || "");
  setControl("#need-budget", selectedBudgetLabel());
  updateEnquiryPreview();
}

function moveFocus() {
  const mode = state.id ? `detail:${state.id}` : "list";
  const enteredDetail = mode.startsWith("detail:") && lastMode !== mode;
  const leftDetail = mode === "list" && String(lastMode || "").startsWith("detail:");
  if (!booted) {
    lastMode = mode;
    return;
  }
  if (enteredDetail) {
    window.scrollTo(0, 0);
    document.querySelector("#detail-title")?.focus({ preventScroll: true, focusVisible: keyboardNav });
  } else if (leftDetail) {
    const previousId = String(lastMode).slice("detail:".length);
    const card = document.querySelector(`[data-id="${CSS.escape(previousId)}"]`);
    if (card) card.focus();
    else document.querySelector("#count")?.focus();
  }
  lastMode = mode;
}

function render() {
  const viewing = Boolean(state.id);
  document.body.classList.toggle("is-detail", viewing);
  const listView = document.querySelector("#list-view");
  const detailView = document.querySelector("#detail-view");
  if (viewing) {
    const item = listings.find((listing) => listing.id === state.id);
    listView.hidden = true;
    detailView.hidden = false;
    detailView.innerHTML = item ? detailHtml(item) : missingHtml(state.id);
    setTitle(item || null);
  } else {
    detailView.hidden = true;
    detailView.innerHTML = "";
    listView.hidden = false;
    renderList();
    setTitle(null);
  }
  const clearButton = document.querySelector("#clear");
  if (clearButton) clearButton.hidden = !filtersActive();
  updateSourceNote();
  if (enquiryDirty) updateEnquiryPreview();
  else syncEnquiryFromFilters();
  moveFocus();
}

function writeFilters() {
  history.replaceState(null, "", hashUrl(buildHash(state)));
  render();
}

function onFilterChange(event) {
  readControls();
  const which = event.target.id || event.target.name;
  const band = BUDGETS.find((entry) => entry.id === state.budget);
  if (which === "budget" && band) {
    if (band.kind === "rent" && state.for === "buy") state.for = "rent";
    if (band.kind === "sale" && state.for === "rent") state.for = "buy";
  } else if (which === "for" && band) {
    if (state.for === "rent" && band.kind === "sale") state.budget = "any";
    if (state.for === "buy" && band.kind === "rent") state.budget = "any";
  }
  syncControls();
  writeFilters();
}

function clearFilters() {
  state.for = "all";
  state.area = "";
  state.bhk = "";
  state.budget = "any";
  state.furnishing = "";
  state.q = "";
  state.sort = "newest";
  state.id = "";
  enquiryDirty = false;
  syncControls();
  writeFilters();
  document.querySelector("#q")?.focus();
}

function closeDetail() {
  if (openedFromList) {
    history.back();
    return;
  }
  const hash = buildHash({ ...state, id: "" });
  history.pushState(null, "", hashUrl(hash));
  readHash();
  syncControls();
  render();
}

function scrollToEnquiry() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelector("#tell-us")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.hidden = false;
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.hidden = true;
  }, 2400);
}

function copyTextSync(value) {
  try {
    const area = document.createElement("textarea");
    area.value = value;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "0";
    area.style.left = "0";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.focus();
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  } catch {
    return false;
  }
}

async function copyText(value) {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    return copyTextSync(value);
  }
}

function showCopyFallback(url) {
  let pop = document.querySelector("#copy-pop");
  if (!pop) {
    pop = document.createElement("div");
    pop.id = "copy-pop";
    pop.className = "copy-pop";
    pop.innerHTML =
      '<p>Copy this link</p><input class="control" id="copy-url" type="text" readonly /><button type="button" class="btn-text" id="copy-close">Close</button>';
    document.body.appendChild(pop);
    pop.querySelector("#copy-close").addEventListener("click", () => {
      pop.hidden = true;
    });
  }
  const input = pop.querySelector("#copy-url");
  input.value = url;
  pop.hidden = false;
  input.focus();
  input.select();
}

function shareUrl(item) {
  const url = new URL(location.href);
  url.hash = buildHash({ ...state, id: item.id });
  return url.toString();
}

async function shareListing(item) {
  const url = shareUrl(item);
  const title = `${item.bhk} BHK for ${dealWord(item.intent)} in ${item.locality}`;
  if (typeof navigator.share === "function") {
    try {
      await navigator.share({ title, text: `${title} (${item.id})`, url });
      return;
    } catch (error) {
      if (error && error.name === "AbortError") return;
    }
  }
  if (copyTextSync(url) || (await copyText(url))) {
    showToast("Link copied");
    return;
  }
  showCopyFallback(url);
}

function fillAreas(items) {
  const select = document.querySelector("#area");
  const names = [...new Set(items.map((item) => item.locality).filter(Boolean))].sort((a, b) =>
    a.localeCompare(b, "en"),
  );
  if (state.area && !names.includes(state.area)) names.push(state.area);
  select.replaceChildren(new Option("All areas", ""));
  for (const name of names) select.add(new Option(name, name));
}

function setupChannel() {
  const link = document.querySelector("#channel-link");
  const note = document.querySelector("#channel-note");
  const url = safeHttpUrl(BROKER.whatsappChannelUrl);
  link.href = url;
  note.hidden = !url.includes("YOUR_CHANNEL_ID");
}

function bindEvents() {
  const filters = document.querySelector("#filters");
  filters.addEventListener("submit", (event) => event.preventDefault());
  filters.addEventListener("change", onFilterChange);
  document.querySelector("#sort").addEventListener("change", onFilterChange);
  document.querySelector("#q").addEventListener("input", (event) => {
    window.clearTimeout(searchTimer);
    searchTimer = window.setTimeout(() => onFilterChange(event), 160);
  });
  document.querySelector("#need-form").addEventListener("input", () => {
    enquiryDirty = true;
    updateEnquiryPreview();
  });
  document.querySelector("#need-form").addEventListener("submit", (event) => {
    event.preventDefault();
    document.querySelector("#need-link").click();
  });
  document.querySelector(".skip").addEventListener("click", (event) => {
    event.preventDefault();
    const results = document.querySelector("#results");
    results.focus();
    results.scrollIntoView();
  });
  document.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;
    if (target.closest("[data-clear]")) {
      event.preventDefault();
      clearFilters();
      return;
    }
    if (target.closest("[data-enquiry]")) {
      event.preventDefault();
      scrollToEnquiry();
      return;
    }
    if (target.closest("[data-back]")) {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      closeDetail();
      return;
    }
    if (target.closest("#share-btn")) {
      event.preventDefault();
      const item = listings.find((listing) => listing.id === state.id);
      if (item) shareListing(item);
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Tab" || event.key === "Enter" || event.key === " ") keyboardNav = true;
    if (event.key === "Escape" && state.id) {
      event.preventDefault();
      closeDetail();
    }
  });
  document.addEventListener("pointerdown", () => {
    keyboardNav = false;
  });
  window.addEventListener("hashchange", () => {
    const previousId = state.id;
    readHash();
    if (!previousId && state.id) openedFromList = true;
    if (!state.id) openedFromList = false;
    syncControls();
    render();
  });
}

async function init() {
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  readHash();
  syncControls();
  bindEvents();
  setupChannel();
  document.querySelector("#need-hint").textContent =
    `Opens WhatsApp to ${formatWaNumber(BROKER.whatsappNumber)}. Nothing is saved on this page.`;
  document.querySelector("#footer-number").textContent = formatWaNumber(BROKER.whatsappNumber);
  sourceInfo = await loadListings(BROKER, LISTINGS);
  listings = sourceInfo.listings;
  fillAreas(listings);
  syncControls();
  render();
  booted = true;
}

init().catch((error) => {
  console.error(error);
  const results = document.querySelector("#results");
  if (results) results.textContent = "The listings could not be loaded. Reload the page.";
});
