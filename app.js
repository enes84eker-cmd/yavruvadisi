/* ====== AYARLAR ====== */
const PHONE = "905457371198";
const SHEET_ID = "1sh02aGS3Md-oSiEFXtNsMyM-b90R2tUuBjF-tvB_6GY"; // "Yavru Vadisi - Yavrular" tablosu
/* ===================== */

const wa = m => "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(m);
const PAGE_IRK = document.body.dataset.irk || "";
document.querySelectorAll(".wa-link").forEach(a => {
  a.href = wa(PAGE_IRK ? `Merhaba, ${PAGE_IRK} yavrularınız hakkında bilgi almak istiyorum.` : "Merhaba, Yavru Vadisi'nden yazıyorum. Yavrular hakkında bilgi almak istiyorum.");
  a.target = "_blank"; a.rel = "noopener";
});
const yr = document.getElementById("yr"); if (yr) yr.textContent = new Date().getFullYear();
const burger = document.getElementById("burger"), menu = document.getElementById("menu");
if (burger) { burger.onclick = () => menu.classList.toggle("open"); menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => menu.classList.remove("open"))); }

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const norm = s => String(s ?? "").trim().toLocaleLowerCase("tr");
const img = u => {
  u = String(u || "").trim(); if (!u) return "";
  const m = u.match(/\/d\/([\w-]{20,})/) || u.match(/[?&]id=([\w-]{20,})/);
  if (m) return `https://lh3.googleusercontent.com/d/${m[1]}=w900`;
  return /^https?:\/\//i.test(u) ? u : "";
};
const price = v => { const n = Number(String(v).replace(/[^\d]/g, "")); return n ? n.toLocaleString("tr-TR") + " ₺" : ""; };
const age = d => {
  const t = Date.parse(d); if (!t) return "";
  const w = Math.floor((Date.now() - t) / 6048e5);
  return w < 0 ? "" : w < 12 ? `${w} haftalık` : `${Math.floor(w / 4.3)} aylık`;
};
const WAI = document.querySelector(".wa-float svg")?.outerHTML || "";
const PAW = `<svg class="ph" viewBox="0 0 64 64"><g fill="#C9A46A"><ellipse cx="32" cy="42" rx="13" ry="11"/><circle cx="17" cy="27" r="6"/><circle cx="27" cy="19" r="6"/><circle cx="37" cy="19" r="6"/><circle cx="47" cy="27" r="6"/></g></svg>`;

let ALL = [], FILTER = "Tümü";
const grid = document.getElementById("grid");

function render() {
  if (!grid) return;
  let items = ALL.filter(x => norm(x.durum) !== "gizli");
  if (PAGE_IRK) items = items.filter(x => norm(x.irk) === norm(PAGE_IRK));
  else if (FILTER !== "Tümü") items = items.filter(x => norm(x.irk) === norm(FILTER));
  const rank = x => ({ "satışta": 0, "rezerve": 1 }[norm(x.durum)] ?? 2);
  items.sort((a, b) => rank(a) - rank(b));
  if (!items.length) {
    grid.innerHTML = `<div class="empty">${PAW.replace('class="ph"','')}<div><b>${PAGE_IRK ? PAGE_IRK + " yavrularımız" : "Yeni yavrularımız"} çok yakında burada</b><p>Ayrılmaya hazır yavrular eklendiğinde ilk size haber verelim. Aradığınız ırkı, cinsiyeti ve rengi WhatsApp'tan yazmanız yeterli.</p></div><a class="btn btn-wa" href="${wa(`Merhaba, ${PAGE_IRK || "yavru"} arıyorum. Uygun yavru olunca haber verir misiniz?`)}" target="_blank" rel="noopener">${WAI}Haber Ver</a></div>`;
    return;
  }
  grid.innerHTML = items.map((x, i) => {
    const pics = x.foto.split(/[\s,]+/).map(img).filter(Boolean);
    const d = norm(x.durum), sold = d.startsWith("yuva");
    const badge = sold ? `<span class="badge sold">Yuvasını buldu</span>` : d === "rezerve" ? `<span class="badge res">Rezerve</span>` : `<span class="badge">${esc(x.irk)}</span>`;
    const facts = [x.cinsiyet, age(x.dogum), x.renk, x.konum].filter(Boolean).map(f => `<span>${esc(f)}</span>`).join("");
    const health = [x.asi && "Aşı: " + x.asi, x.cip && "Mikroçip: " + x.cip].filter(Boolean).join(" · ");
    const msg = `Merhaba, sitenizdeki ${x.irk} yavru${x.isim ? " " + x.isim : ""} hakkında bilgi almak istiyorum.`;
    return `<article class="card${sold ? " sold-card" : ""}">
      <div class="pic" ${pics[0] ? `style="background-image:url('${esc(pics[0])}');cursor:zoom-in" data-i="${i}"` : ""}>${pics[0] ? "" : PAW}${badge}${pics.length > 1 ? `<span class="more">+${pics.length - 1} foto</span>` : ""}</div>
      <div class="body">
        <h3>${esc(x.isim || x.irk)}${x.isim ? `<small>${esc(x.irk)}</small>` : ""}</h3>
        ${!sold && price(x.fiyat) ? `<div class="price">${price(x.fiyat)}</div>` : ""}
        ${facts ? `<div class="facts">${facts}</div>` : ""}
        ${health ? `<div class="note">${esc(health)}</div>` : ""}
        ${x.not ? `<div class="note">${esc(x.not)}</div>` : ""}
        ${x.video && /^https?:/.test(x.video) ? `<a class="vid" href="${esc(x.video)}" target="_blank" rel="noopener">▶ Videosunu izle</a>` : ""}
        ${sold ? "" : `<a class="btn btn-wa" href="${wa(msg)}" target="_blank" rel="noopener">${WAI}WhatsApp'tan Sor</a>`}
      </div></article>`;
  }).join("");
  grid.querySelectorAll(".pic[data-i]").forEach(p => p.onclick = () => openLB(items[+p.dataset.i].foto.split(/[\s,]+/).map(img).filter(Boolean)));
}

document.querySelectorAll(".tab").forEach(b => b.onclick = () => {
  document.querySelectorAll(".tab").forEach(t => t.classList.remove("on")); b.classList.add("on"); FILTER = b.dataset.f; render();
});

const lb = document.getElementById("lb"); let LP = [], LI = 0;
function openLB(p) { if (!lb || !p.length) return; LP = p; LI = 0; showLB(); lb.classList.add("on"); }
function showLB() { lb.querySelector("img").src = LP[LI]; }
if (lb) {
  lb.querySelector(".x").onclick = () => lb.classList.remove("on");
  lb.querySelector(".p").onclick = () => { LI = (LI - 1 + LP.length) % LP.length; showLB(); };
  lb.querySelector(".n").onclick = () => { LI = (LI + 1) % LP.length; showLB(); };
  lb.onclick = e => { if (e.target === lb) lb.classList.remove("on"); };
}

async function load() {
  if (!grid) return;
  try {
    const r = await fetch(`https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json&headers=1&t=${Date.now()}`);
    const t = await r.text();
    const j = JSON.parse(t.slice(t.indexOf("{"), t.lastIndexOf("}") + 1));
    const cols = j.table.cols.map(c => norm(c.label));
    const ix = n => cols.findIndex(c => c.startsWith(norm(n)));
    const map = { durum: ix("durum"), irk: ix("ırk"), isim: ix("isim"), cinsiyet: ix("cinsiyet"), dogum: ix("doğum"), renk: ix("renk"), fiyat: ix("fiyat"), foto: ix("fotoğraf"), video: ix("video"), asi: ix("aşı"), cip: ix("mikroçip"), konum: ix("konum"), not: ix("not") };
    ALL = j.table.rows.map(row => {
      const o = {};
      for (const k in map) { const c = map[k] < 0 ? null : row.c[map[k]]; o[k] = c ? String(k === "dogum" && typeof c.v === "string" && c.v.startsWith("Date(") ? (() => { const a = c.v.slice(5, -1).split(",").map(Number); return new Date(a[0], a[1], a[2]).toISOString().slice(0, 10); })() : (k === "fiyat" && typeof c.v === "number" ? c.v : (c.f ?? c.v ?? ""))).trim() : ""; }
      return o;
    }).filter(o => o.irk);
  } catch (e) { console.warn("Yavrular yüklenemedi", e); ALL = []; }
  render();
}
load();
