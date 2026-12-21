/* Site code. Normally no edits needed. */

const PLACEHOLDER = "images/placeholder.svg";

/* ==========================================================
   3. CODE (normally no edits needed below)
   ========================================================== */
const $ = (s, r = document) => r.querySelector(s);
const state = { cat: "All", q: "", list: [], idx: -1, lastFocus: null };

const phoneOk = n => /^\d{10,15}$/.test(n);
const baseDir = () => CONFIG.siteUrl || (location.origin + location.pathname.replace(/[^/]*$/, ""));
const itemUrl = id => baseDir() + "share/" + encodeURIComponent(id) + ".html";
const picked = [];
let LIVE = null;   // { g24, s } rupees per gram, set when the live rate loads
const money = n => "₹" + Math.round(n).toLocaleString("en-IN");
function purityFactor(p) {
  const k = /(\d+)\s*K/i.exec(p.purity || ""); if (k) return k[1] / 24;
  const n = /(\d{3})/.exec(p.purity || ""); return n ? n[1] / 1000 : 0;
}
function estimate(p) {
  if (!LIVE || !p.netWeight || !purityFactor(p)) return null;
  const rate = (p.category === "Silver" ? LIVE.s : LIVE.g24) * purityFactor(p);
  const metal = rate * p.netWeight, m = String(p.making || "");
  let making = 0;
  if (m.includes("%")) making = metal * parseFloat(m) / 100;
  else if (/\/g/i.test(m)) making = parseFloat(m.replace(/[^\d.]/g, "")) * p.netWeight;
  const gst = (metal + making) * (CONFIG.gstPercent || 0) / 100;
  return { metal, making, gst, total: metal + making + gst };
}

function waLink(text) {
  if (!phoneOk(CONFIG.whatsapp)) return "#";
  return "https://wa.me/" + CONFIG.whatsapp + (text ? "?text=" + encodeURIComponent(text) : "");
}
function productMessage(p) {
  return `Hello ${CONFIG.name}, I would like to enquire about this piece:\n` +
    `SKU: ${p.id}\nProduct: ${p.name}\nApprox. weight: ${p.weight}\n` +
    (p.purity ? `Purity: ${p.purity}\n` : "") + (p.making ? `Making charges: ${p.making}\n` : "") +
    `Please share today's gold/silver rate, purity details, making charges and availability.\n` +
    `Design link: ${itemUrl(p.id)}`;
}
function renderPick() {
  const bar = $("#pick"); bar.hidden = picked.length === 0;
  $("#pick-n").textContent = picked.length + (picked.length === 1 ? " design selected" : " designs selected");
  const msg = `Hello ${CONFIG.name}, I would like to enquire about these pieces:\n` +
    picked.map((p, i) => `${i + 1}. ${p.id} - ${p.name} (${p.weight})\n   ${itemUrl(p.id)}`).join("\n") +
    `\nPlease share today's gold/silver rate, purity details, making charges and availability.`;
  $("#pick-send").href = waLink(msg);
  document.querySelectorAll(".add").forEach(b => {
    const on = picked.some(p => p.id === b.dataset.id);
    b.textContent = on ? "Remove from list" : "Add to list"; b.setAttribute("aria-pressed", String(on));
  });
}
function togglePick(p) {
  const i = picked.findIndex(x => x.id === p.id);
  if (i >= 0) picked.splice(i, 1); else picked.push(p);
  renderPick();
}
function renderRates() {
  const r = CONFIG.rates; if (!r || (!r.gold && !r.silver)) return;
  const parts = [r.gold && "Gold: " + r.gold, r.silver && "Silver: " + r.silver, r.updated && "Updated " + r.updated];
  const el = $("#rates"); el.textContent = parts.filter(Boolean).join("   |   "); el.hidden = false;
}
async function renderLive() {
  const r = CONFIG.rates || {};
  if (!CONFIG.liveRates || r.gold || r.silver) return;   // the shop's own rate, when entered, replaces the estimate
  const el = $("#live");
  const get = async u => {
    const ac = new AbortController(), t = setTimeout(() => ac.abort(), 6000);
    try { const r = await fetch(u, { signal: ac.signal }); if (!r.ok) throw new Error(r.status); return await r.json(); }
    finally { clearTimeout(t); }
  };
  try {
    let c = null;
    try { c = JSON.parse(sessionStorage.getItem("ij-live")); } catch (e) {}
    if (!c || Date.now() - c.t > 600000) {
      const [g, s, fx] = await Promise.all([get("https://api.gold-api.com/price/XAU"), get("https://api.gold-api.com/price/XAG"), get("https://open.er-api.com/v6/latest/USD")]);
      c = { t: Date.now(), g: Number(g.price), s: Number(s.price), inr: Number(fx.rates.INR) };
      try { sessionStorage.setItem("ij-live", JSON.stringify(c)); } catch (e) {}
    }
    if (![c.g, c.s, c.inr].every(n => n > 0)) throw new Error("bad data");
    const OZ = 31.1035, f = money;
    const spotG = c.g * c.inr / OZ, addG = CONFIG.goldAddPerGram || 0;
    const g24 = spotG + addG, s = c.s * c.inr / OZ + (CONFIG.silverAddPerGram || 0);
    LIVE = { g24, s }; if (!$("#lb").hidden) fillLb();
    el.textContent = "";
    [["Gold 24K", f(g24)], ["Gold 22K", f(g24 * 22 / 24)], ["Silver", f(s)]].forEach(([k, v]) => {
      const p = document.createElement("span"); p.className = "pill";
      const i = document.createElement("i"); i.textContent = k; p.append(i, " " + v + " /g"); el.appendChild(p);
    });
    const note = document.createElement("small");
    note.textContent = `Gold: international price in rupees (${f(spotG)}) + ${f(addG)} added per gram. 22K is worked out from 24K. Excludes GST and making charges. The shop's rate may differ, so message us for today's rate.`;
    el.appendChild(note); el.hidden = false;
  } catch (e) { el.hidden = true; }
}
function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.hidden = false;
  clearTimeout(toast.t); toast.t = setTimeout(() => (t.hidden = true), 2400);
}
function markPlaceholder(img) {
  if (img.dataset.failed) return;
  img.dataset.failed = "1"; img.src = PLACEHOLDER;
  const b = img.closest(".ph"); if (b && !b.querySelector(".badge")) {
    const s = document.createElement("span"); s.className = "badge"; s.textContent = "Sample image"; b.appendChild(s);
  }
}

/* ---- Shop details ---- */
function bindShop() {
  document.querySelectorAll("[data-bind]").forEach(el => (el.textContent = CONFIG[el.dataset.bind] || ""));
  document.querySelectorAll("[data-wa=general]").forEach(a => {
    a.href = waLink(`Hello ${CONFIG.name}, I would like to know more about your jewellery.`);
  });
  document.querySelectorAll("[data-wa=custom]").forEach(a => {
    a.href = waLink(`Hello ${CONFIG.name}, I would like to place a custom jewellery order. Please tell me how to get started.`);
  });
  const ul = $("#phones");
  CONFIG.phones.forEach(p => {
    const li = document.createElement("li"), a = document.createElement("a");
    a.href = "tel:" + p.replace(/[^\d+]/g, ""); a.textContent = p; li.appendChild(a); ul.appendChild(li);
  });
  const q = encodeURIComponent(CONFIG.name + ", " + CONFIG.address);
  $("#dir").href = "https://www.google.com/maps/search/?api=1&query=" + q;
  $("#map").src = CONFIG.mapsEmbed || "https://www.google.com/maps?q=" + q + "&output=embed";
  if (CONFIG.instagram.startsWith("https://")) { const ig = $("#ig"); ig.href = CONFIG.instagram; ig.hidden = false; }
  $("#yr").textContent = new Date().getFullYear();
  document.querySelectorAll("img[data-ph]").forEach(i => {
    const fallback = () => { if (!i.dataset.failed) { i.dataset.failed = 1; i.src = PLACEHOLDER; } };
    i.addEventListener("error", fallback);
    if (i.complete && i.naturalWidth === 0) fallback();   // image already failed before this script ran
  });
}

/* ---- Catalogue ---- */
function matches(p) {
  const inCat = state.cat === "All" || p.category === state.cat || p.tags.includes(state.cat);
  const q = state.q.trim().toLowerCase();
  return inCat && (!q || p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q));
}
function renderChips() {
  const box = $("#chips"); box.textContent = "";
  CATEGORIES.forEach(c => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "chip"; b.textContent = c; b.setAttribute("aria-pressed", String(c === state.cat));
    b.addEventListener("click", () => { state.cat = c; renderChips(); renderGrid(); });
    box.appendChild(b);
  });
}
function renderGrid() {
  const grid = $("#grid"); grid.textContent = "";
  state.list = PRODUCTS.filter(matches);
  state.list.forEach(p => {
    const card = document.createElement("article"); card.className = "card pop"; card.style.setProperty("--i", Math.min(state.list.indexOf(p), 8));
    const ph = document.createElement("button"); ph.type = "button"; ph.className = "ph";
    ph.setAttribute("aria-label", "View " + p.name + " larger");
    const img = document.createElement("img");
    img.src = p.image; img.alt = `${p.name}, ${p.category} jewellery, ${p.weight}`;
    img.width = 400; img.height = 500; img.loading = "lazy";
    img.addEventListener("error", () => markPlaceholder(img));
    ph.appendChild(img); ph.addEventListener("click", () => openLb(p.id));
    const body = document.createElement("div"); body.className = "card-b";
    const h = document.createElement("h3"); h.textContent = p.name;
    const m = document.createElement("p"); m.className = "meta"; m.textContent = `${p.id} · ${p.category} · ${p.weight}`;
    const m2 = document.createElement("p"); m2.className = "meta spec-line";
    m2.textContent = [p.purity, p.netWeight && "Net " + p.netWeight + "g", p.making && "Making " + p.making].filter(Boolean).join(" · ");
    const wa = document.createElement("a"); wa.className = "btn btn-gold"; wa.textContent = "Ask on WhatsApp";
    wa.href = waLink(productMessage(p)); wa.target = "_blank"; wa.rel = "noopener noreferrer";
    const add = document.createElement("button"); add.type = "button"; add.className = "btn btn-line add";
    add.dataset.id = p.id; add.addEventListener("click", () => togglePick(p));
    body.append(h, m, m2, wa, add); card.append(ph, body); grid.appendChild(card);
  });
  renderPick();
  $("#empty").hidden = state.list.length > 0;
  $("#count").textContent = state.list.length ? `${state.list.length} piece${state.list.length > 1 ? "s" : ""}` : "";
}

/* ---- Lightbox with shareable links ---- */
function fillLb() {
  const p = state.list[state.idx]; if (!p) return;
  const img = $("#lb-img"); delete img.dataset.failed;
  img.classList.remove("fade"); void img.offsetWidth; img.classList.add("fade");
  img.src = p.image; img.alt = `${p.name}, ${p.category} jewellery, ${p.weight}`;
  img.onerror = () => { if (!img.dataset.failed) { img.dataset.failed = 1; img.src = PLACEHOLDER; } };
  $("#lb-name").textContent = p.name;
  $("#lb-meta").textContent = `SKU ${p.id} · ${p.category} · Approx. ${p.weight}`;
  $("#lb-wa").href = waLink(productMessage(p));
  const dl = $("#lb-d"); dl.textContent = "";
  [["Purity", p.purity], ["Gross weight (approx.)", p.weight], ["Net weight", p.netWeight && p.netWeight + " g"], ["Stones", p.stone],
   ["Making charges", p.making], ["Size", p.size], ["Hallmark", p.hallmark]].forEach(([k, v]) => {
    if (!v) return; const dt = document.createElement("dt"), dd = document.createElement("dd");
    dt.textContent = k; dd.textContent = v; dl.append(dt, dd);
  });
  $("#lb-sample").hidden = !p.sample;
  const box = $("#lb-est"), e = estimate(p); box.textContent = "";
  box.hidden = !e;
  if (e) {
    const t = document.createElement("h4"); t.textContent = "Approximate price"; box.appendChild(t);
    [["Metal value", e.metal], ["Making charges", e.making], [`GST ${CONFIG.gstPercent || 0}%`, e.gst], ["Estimated total", e.total]].forEach(([k, v], i) => {
      const r = document.createElement("p"); if (i === 3) r.className = "tot";
      const a1 = document.createElement("span"), b1 = document.createElement("span"); a1.textContent = k; b1.textContent = money(v); r.append(a1, b1); box.appendChild(r);
    });
    const n = document.createElement("small"); n.textContent = "Estimate only. Stones and other charges are extra. The shop confirms the final price."; box.appendChild(n);
  }
  history.replaceState(null, "", "?item=" + encodeURIComponent(p.id));
}
function openLb(id) {
  if (!state.list.some(p => p.id === id)) { state.cat = "All"; state.q = ""; renderChips(); renderGrid(); }
  state.idx = state.list.findIndex(p => p.id === id); if (state.idx < 0) return;
  state.lastFocus = document.activeElement; fillLb();
  $("#lb").hidden = false; document.body.style.overflow = "hidden"; $("#lb-x").focus();
}
function closeLb() {
  $("#lb").hidden = true; document.body.style.overflow = "";
  history.replaceState(null, "", location.pathname + location.hash);
  if (state.lastFocus) state.lastFocus.focus();
}
function stepLb(d) { state.idx = (state.idx + d + state.list.length) % state.list.length; fillLb(); }
async function shareLb() {
  const p = state.list[state.idx], url = itemUrl(p.id);
  const data = { title: `${p.name} | ${CONFIG.name}`, text: `${p.name} (${p.id}) at ${CONFIG.name}`, url };
  try {
    if (navigator.share) { await navigator.share(data); return; }
    await navigator.clipboard.writeText(url); toast("Link copied");
  } catch (e) { if (e.name !== "AbortError") window.prompt("Copy this link:", url); }
}

/* ---- Language ---- */
function setLang(l) {
  document.documentElement.lang = l;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    if (!el.dataset.en) el.dataset.en = el.textContent;
    el.textContent = (I18N[l] && I18N[l][el.dataset.i18n]) || el.dataset.en;
  });
  $("#lang").textContent = l === "te" ? "English" : "తెలుగు";
  try { localStorage.setItem("ij-lang", l); } catch (e) {}
}

/* ---- Wire up ---- */
bindShop(); renderRates(); renderLive(); renderChips(); renderGrid();
$("#pick-clear").addEventListener("click", () => { picked.length = 0; renderPick(); });
$("#q").addEventListener("input", e => { state.q = e.target.value; renderGrid(); });
$("#clear").addEventListener("click", () => { state.q = ""; state.cat = "All"; $("#q").value = ""; renderChips(); renderGrid(); });

const burger = $("#burger"), menu = $("#menu");
burger.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  burger.setAttribute("aria-expanded", String(open)); burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});
menu.addEventListener("click", e => { if (e.target.closest("a")) { menu.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); } });

$("#lb-x").addEventListener("click", closeLb);
$("#lb-prev").addEventListener("click", () => stepLb(-1));
$("#lb-next").addEventListener("click", () => stepLb(1));
$("#lb-share").addEventListener("click", shareLb);
$("#lb").addEventListener("click", e => { if (e.target.id === "lb") closeLb(); });
document.addEventListener("keydown", e => {
  if ($("#lb").hidden) { if (e.key === "Escape") { menu.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); } return; }
  if (e.key === "Escape") closeLb();
  else if (e.key === "ArrowLeft") stepLb(-1);
  else if (e.key === "ArrowRight") stepLb(1);
  else if (e.key === "Tab") {
    const f = [...$("#lb").querySelectorAll("button,a[href]")].filter(x => x.offsetParent !== null);
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

const toTop = $("#totop");
toTop.addEventListener("click", () => window.scrollTo({ top: 0 }));
window.addEventListener("scroll", () => { toTop.hidden = window.scrollY < 600; $(".nav").classList.toggle("scrolled", window.scrollY > 10); }, { passive: true });

$("#lang").addEventListener("click", () => setLang(document.documentElement.lang === "te" ? "en" : "te"));
try { if (localStorage.getItem("ij-lang") === "te") setLang("te"); } catch (e) {}

/* Shared link: ?item=IJ-GD-001 opens that design; ?cat=Bridal opens a category */
const params = new URLSearchParams(location.search);
if (params.get("cat") && CATEGORIES.includes(params.get("cat"))) { state.cat = params.get("cat"); renderChips(); renderGrid(); }
if (params.get("item")) { openLb(params.get("item")); const c = $("#collections"); if (c) c.scrollIntoView(); }

/* Scroll reveal (skipped when the visitor prefers reduced motion) */
(function () {
  const els = document.querySelectorAll(".trust p,.sec h2,.sec .sub,.split > *,.narrow > *,.foot-in > *");
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
  els.forEach(el => {
    el.classList.add("reveal");
    el.style.transitionDelay = Math.min([...el.parentNode.children].indexOf(el), 4) * 90 + "ms";
    io.observe(el);
  });
})();
