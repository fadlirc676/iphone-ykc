// Fungsi bersama: header, footer, format rupiah, kartu produk, link WhatsApp, cicilan, estimasi tukar tambah.
"use strict";
const C = window.YKC;
const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const rp = (n) => (n == null || isNaN(n) ? "[HARGA]" : "Rp " + Math.round(n).toLocaleString("id-ID"));

function waLink(text) {
  const num = C.store.whatsapp;
  const q = encodeURIComponent(text || `Halo ${C.store.name}, saya mau tanya stok iPhone.`);
  return num ? `https://wa.me/${num}?text=${q}` : `#wa-belum-diatur`;
}
function monthly(price, tenor, dp = 0) {
  if (!price) return null;
  const principal = Math.max(price - dp, 0);
  return (principal + principal * C.installment.monthlyRate * tenor) / tenor;
}
function tradeInEstimate({ model, storage, condition, set, battery }) {
  const base = C.tradeIn[model];
  if (!base) return null;
  const f = C.tradeInFactors;
  let v = base * (f.condition[condition] ?? 1) * (f.set[set] ?? 1) * (f.storage[storage] ?? 1);
  const b = Number(battery);
  if (b && b < 85) v *= 1 - Math.min((85 - b) * 0.012, 0.25); // potong 1,2% per poin di bawah 85%
  return Math.round(v / 50000) * 50000;
}
const unitTitle = (u) => `${u.series} ${u.storage}`;
function unitCard(u) {
  const m = monthly(u.price, 12);
  return `<article class="pcard">
    <div class="pcard-top"><span class="badge">Grade ${esc(u.grade)}</span><button class="heart" aria-label="Simpan" data-fav="${u.id}">♡</button></div>
    <a href="detail.html?id=${encodeURIComponent(u.id)}" class="ph">${u.photo ? `<img src="${esc(u.photo)}" alt="${esc(unitTitle(u))}">` : "Foto iPhone"}</a>
    <h4>${esc(unitTitle(u))}</h4>
    <p class="sub">${esc(u.color)} · Baterai ${esc(u.battery)}% · ${esc(u.set)}</p>
    <p class="price"><b>${rp(u.price)}</b> <span>atau ${m ? rp(m) : "[CICILAN]"}/bln</span></p>
    <div class="btns"><a class="btn pri sm" href="${waLink(`Halo, saya tertarik ${unitTitle(u)} ${u.color} (Grade ${u.grade}). Masih ada?`)}">Beli via WA</a><a class="btn sm" href="detail.html?id=${encodeURIComponent(u.id)}">Detail</a></div>
  </article>`;
}

function chrome() {
  const s = C.store;
  const h = document.createElement("header");
  h.className = "nav";
  h.innerHTML = `<div class="wrap nav-in">
    <a href="index.html" class="logo"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2 3 7v10l9 5 9-5V7z"/><path d="m3 7 9 5 9-5M12 12v10"/></svg>${esc(s.name)}</a>
    <nav class="links"><a href="index.html#katalog">iPhone Second</a><a href="tukar-tambah.html">Tukar Tambah</a><a href="index.html#cara">Service</a><a href="index.html#faq">Tentang</a><a href="index.html#lokasi">Lokasi</a></nav>
    <a class="btn pri" href="${waLink()}">Chat WhatsApp</a></div>`;
  document.body.prepend(h);
  const f = document.createElement("footer");
  f.innerHTML = `<div class="wrap foot"><div><b>${esc(s.name)}</b><p>${esc(s.address)} · ${esc(s.hours)}</p></div>
    <p>WhatsApp ${s.whatsapp ? "+" + esc(s.whatsapp) : "[NOMOR]"} · Instagram ${esc(s.instagram)}</p></div>
    ${C.DEMO_MODE ? `<p class="demo">Mode demo: harga, stok, dan estimasi di halaman ini adalah contoh.</p>` : ""}`;
  document.body.append(f);
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href="#wa-belum-diatur"]');
    if (a) { e.preventDefault(); alertBox("Nomor WhatsApp belum diatur di data.js"); }
    const fav = e.target.closest("[data-fav]");
    if (fav) fav.textContent = fav.textContent === "♡" ? "♥" : "♡";
  });
}
function alertBox(msg) {
  let t = $(".toast"); if (!t) { t = document.createElement("div"); t.className = "toast"; document.body.append(t); }
  t.textContent = msg; t.classList.add("show"); setTimeout(() => t.classList.remove("show"), 2500);
}
document.addEventListener("DOMContentLoaded", chrome);
