/* ====== AYARLAR ====== */
const PHONE = "905457371198";
const SHEET_ID = "1sh02aGS3Md-oSiEFXtNsMyM-b90R2tUuBjF-tvB_6GY"; // "Yavru Vadisi - Yavrular" tablosu = yönetim paneli
/* ===================== */

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const wa = m => "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(m);
const PAGE = document.body.dataset.page || "", PAGE_IRK = document.body.dataset.irk || "";
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const norm = s => String(s ?? "").trim().toLocaleLowerCase("tr");
const WAI = $(".wa-float svg")?.outerHTML || "";
const PAW = `<svg class="ph" viewBox="0 0 64 64"><g fill="#A87542"><ellipse cx="32" cy="42" rx="13" ry="11"/><circle cx="17" cy="27" r="6"/><circle cx="27" cy="19" r="6"/><circle cx="37" cy="19" r="6"/><circle cx="47" cy="27" r="6"/></g></svg>`;

/* Genel: WhatsApp linkleri, menü, yıl */
$$(".wa-link").forEach(a => {
  a.href = wa(a.dataset.msg || (PAGE_IRK ? `Merhaba, ${PAGE_IRK} yavrularınız hakkında bilgi almak istiyorum.` : "Merhaba, Yavru Vadisi'nden yazıyorum. Yavrular hakkında bilgi almak istiyorum."));
  a.target = "_blank"; a.rel = "noopener";
});
$$("#yr").forEach(e => e.textContent = new Date().getFullYear());
const burger = $("#burger"), menu = $("#menu");
if (burger) burger.onclick = () => menu.classList.toggle("open");

/* Google Ads dönüşüm takibi: WhatsApp ve telefon tıklamaları */
const CONV = { wa: "AW-18618807954/7uEKCOGX2cYdEJLtka5F", tel: "AW-18618807954/spSrCOSX2cYdEJLtka5F" };
const track = k => { try { window.gtag && gtag("event", "conversion", { send_to: CONV[k], transport_type: "beacon" }); } catch (e) {} };
document.addEventListener("click", e => {
  const a = e.target.closest && e.target.closest("a[href]"); if (!a) return;
  const h = a.getAttribute("href") || "";
  if (/^tel:/i.test(h)) track("tel");
  else if (/wa\.me|whatsapp\.com/i.test(h) || a.classList.contains("wa-link")) track("wa");
}, true);

/* İletişim formları → WhatsApp mesajı */
$$("form[data-wa]").forEach(f => f.onsubmit = e => {
  e.preventDefault();
  const v = n => (f.elements[n]?.value || "").trim();
  const lines = [f.dataset.wa || "Merhaba, Yavru Vadisi sitesinden yazıyorum.", v("ad") && "Ad Soyad: " + v("ad"), v("tel") && "Telefon: " + v("tel"), v("sehir") && "Şehir/İlçe: " + v("sehir"), v("mesaj")].filter(Boolean);
  track("wa");
  window.open(wa(lines.join("\n")), "_blank", "noopener");
});

/* Yardımcılar */
const img = (u, w = 1000) => {
  u = String(u || "").trim(); if (!u) return "";
  const m = u.match(/\/d\/([\w-]{20,})/) || u.match(/[?&]id=([\w-]{20,})/);
  if (m) return `https://lh3.googleusercontent.com/d/${m[1]}=w${w}`;
  return /^https?:\/\//i.test(u) ? u : "";
};
const pics = (x, w) => x.foto.split(/[\s,]+/).map(u => img(u, w)).filter(Boolean);
const price = v => { const n = Number(String(v).replace(/[^\d]/g, "")); return n ? n.toLocaleString("tr-TR") + " ₺" : ""; };
const age = d => {
  const t = Date.parse(d); if (!t) return "";
  const w = Math.floor((Date.now() - t) / 6048e5);
  return w < 0 ? "" : w < 12 ? `${w} haftalık` : `${Math.floor(w / 4.3)} aylık`;
};
const trDate = d => { const t = Date.parse(d); return t ? new Date(t).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" }) : ""; };
const status = x => { const d = norm(x.durum); return d.includes("yuva") ? "sold" : d.startsWith("rezerve") ? "res" : d.startsWith("sipariş") ? "order" : "ok"; };
const STATUS_TXT = { ok: "Satışta", res: "Rezerve", sold: "Yeni yuvasını buldu", order: "Sipariş üzerine" };
const PRIO = ["toy poodle", "pomeranian", "maltipoo", "maltese"];
const bprio = x => { const i = PRIO.findIndex(p => norm(x.irk).startsWith(p)); return i < 0 ? 9 : i; };
const sexIcon = s => /^e/i.test(s) ? "♂ " : /^d/i.test(s) ? "♀ " : "";
const link = x => `/ilan/${encodeURIComponent(x.kod)}`;
const health = x => [x.asi && "Aşıları yapıldı", /veteriner/i.test(x.not + " " + x.aciklama) && "Veteriner kontrollü"].filter(Boolean).join(" · ");

function card(x) {
  const p = pics(x, 700), st = status(x);
  const chips = [x.cinsiyet && sexIcon(x.cinsiyet) + x.cinsiyet, age(x.dogum), x.renk].filter(Boolean).map(c => `<span>${esc(c)}</span>`).join("");
  return `<article class="card${st === "sold" ? " is-sold" : ""}">
    <a class="pic" href="${link(x)}" ${p[0] ? `style="background-image:url('${esc(p[0])}')"` : ""} aria-label="${esc(x.isim || x.irk)}">${p[0] ? "" : PAW}<span class="badge ${st}">${STATUS_TXT[st]}</span>${p.length > 1 ? `<span class="count">${p.length} foto</span>` : ""}</a>
    <div class="body">
      <h3><a href="${link(x)}">${esc(x.isim ? x.isim : x.irk + " Yavru")}</a>${x.isim ? `<small>${esc(x.irk)}</small>` : ""}</h3>
      ${chips ? `<div class="chips">${chips}</div>` : ""}
      ${health(x) ? `<div class="vhl">✓ ${esc(health(x))}</div>` : ""}
      ${st !== "sold" ? (price(x.fiyat) ? `<div class="price">${price(x.fiyat)}</div>` : `<div class="ask">${st === "order" ? "Güncel yavru ve fiyat için yazın" : "Fiyat için mesaj gönderin"}</div>`) : ""}
      <div class="foot"><a class="btn btn-line" href="${link(x)}">Detay<span class="lg">ları Gör</span></a>${st === "sold" ? "" : `<a class="btn btn-wa" href="${wa(st === "order" ? `Merhaba, ${x.irk} yavru arıyorum. Güncel yavrularınız ve fiyat hakkında bilgi alabilir miyim?` : `Merhaba, sitenizdeki ${x.irk}${x.isim ? " " + x.isim : ""} yavru hakkında bilgi almak istiyorum.`)}" target="_blank" rel="noopener" aria-label="WhatsApp ile sor">${WAI}<span>Sor</span></a>`}</div>
    </div></article>`;
}
const emptyBox = (t, irk) => `<div class="empty">${PAW.replace('class="ph"', "")}<div><b>${t}</b><p>Yeni yavrular eklendiğinde ilk size haber verelim. Aradığınız ırkı, cinsiyeti ve rengi WhatsApp'tan yazmanız yeterli.</p></div><a class="btn btn-wa" href="${wa(`Merhaba, ${irk || "yavru"} arıyorum. Uygun yavru olunca haber verir misiniz?`)}" target="_blank" rel="noopener">${WAI}Haber Ver</a></div>`;
const rank = x => ({ ok: 0, res: 1, order: 2, sold: 3 }[status(x)] * 10 + bprio(x));

/* Lightbox */
const lb = $("#lb"); let LP = [], LI = 0;
const showLB = () => lb.querySelector("img").src = LP[LI];
function openLB(p, i = 0) { if (!lb || !p.length) return; LP = p; LI = i; showLB(); lb.classList.add("on"); }
if (lb) {
  lb.querySelector(".x").onclick = () => lb.classList.remove("on");
  lb.querySelector(".p").onclick = () => { LI = (LI - 1 + LP.length) % LP.length; showLB(); };
  lb.querySelector(".n").onclick = () => { LI = (LI + 1) % LP.length; showLB(); };
  lb.onclick = e => { if (e.target === lb) lb.classList.remove("on"); };
  document.addEventListener("keydown", e => { if (!lb.classList.contains("on")) return; if (e.key === "Escape") lb.classList.remove("on"); if (e.key === "ArrowRight") lb.querySelector(".n").click(); if (e.key === "ArrowLeft") lb.querySelector(".p").click(); });
}

/* Veri: Google Tablo */
async function loadData() {
  const r = await fetch(`https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json&headers=1&t=${Date.now()}`);
  const t = await r.text();
  const j = JSON.parse(t.slice(t.indexOf("{"), t.lastIndexOf("}") + 1));
  const cols = j.table.cols.map(c => norm(c.label));
  const ix = n => cols.findIndex(c => c.startsWith(norm(n)));
  const map = { durum: ix("durum"), irk: ix("ırk"), isim: ix("isim"), cinsiyet: ix("cinsiyet"), dogum: ix("doğum"), renk: ix("renk"), fiyat: ix("fiyat"), foto: ix("fotoğraf"), video: ix("video"), asi: ix("aşı"), cip: ix("mikroçip"), konum: ix("konum"), not: ix("not"), kod: ix("kod"), one: ix("öne"), aciklama: ix("açıklama"), anne: ix("anne"), baba: ix("baba") };
  return j.table.rows.map((row, n) => {
    const o = {};
    for (const k in map) {
      const c = map[k] < 0 ? null : row.c[map[k]];
      let v = "";
      if (c) {
        if (k === "dogum" && typeof c.v === "string" && c.v.startsWith("Date(")) { const a = c.v.slice(5, -1).split(",").map(Number); v = new Date(a[0], a[1], a[2]).toISOString().slice(0, 10); }
        else if (k === "fiyat" && typeof c.v === "number") v = c.v;
        else v = c.f ?? c.v ?? "";
      }
      o[k] = String(v).trim();
    }
    o.kod = o.kod || "ilan-" + (n + 2);
    return o;
  }).filter(o => o.irk && norm(o.durum) !== "gizli");
}

/* Sayfalar */
async function init() {
  const grid = $("#grid");
  if (!grid && PAGE !== "detail" && PAGE !== "fiyat") return;
  let ALL = [];
  try { ALL = await loadData(); } catch (e) { console.warn("Yavrular yüklenemedi", e); }

  if (PAGE === "fiyat") {
    $$("[data-fiyat]").forEach(el => {
      const n = el.dataset.fiyat, f = ALL.filter(x => norm(x.irk) === norm(n) && status(x) === "ok"), ps = f.map(x => Number(String(x.fiyat).replace(/[^\d]/g, ""))).filter(Boolean);
      el.textContent = ps.length ? (Math.min(...ps) === Math.max(...ps) ? price(ps[0]) : `${price(Math.min(...ps))} – ${price(Math.max(...ps))}`) : "WhatsApp'tan sorun";
      const c = $(`[data-adet="${n}"]`); if (c) c.textContent = f.length ? `${f.length} yavru` : "Şu an yok";
    });
    return;
  }
  if (PAGE === "home") {
    let f = ALL.filter(x => /^e/i.test(x.one) && status(x) !== "sold");
    if (f.length < 3) f = f.concat(ALL.filter(x => !f.includes(x) && status(x) !== "sold").sort((a, b) => rank(a) - rank(b)));
    f = f.slice(0, 6);
    grid.innerHTML = f.length ? f.map(card).join("") : emptyBox("Yeni yavrularımız çok yakında burada");
  }

  if (PAGE === "breed") {
    const f = ALL.filter(x => norm(x.irk) === norm(PAGE_IRK)).sort((a, b) => rank(a) - rank(b));
    grid.innerHTML = f.length ? f.map(card).join("") : emptyBox(`${PAGE_IRK} yavrularımız çok yakında burada`, PAGE_IRK);
  }

  if (PAGE === "list") {
    const box = $("#filters"), known = $$("input[name=irk]", box).map(i => i.value);
    [...new Set(ALL.map(x => x.irk))].filter(i => !known.some(k => norm(k) === norm(i))).forEach(i => {
      $("#irk-list").insertAdjacentHTML("beforeend", `<label><input type="checkbox" name="irk" value="${esc(i)}">${esc(i)}</label>`);
    });
    const q = new URLSearchParams(location.search).get("irk");
    if (q) $$("input[name=irk]", box).forEach(i => { if (norm(i.value) === norm(q)) i.checked = true; });
    const draw = () => {
      const sel = n => $$(`input[name=${n}]:checked`, box).map(i => norm(i.value));
      const irk = sel("irk"), cins = sel("cins"), dur = sel("dur");
      const f = ALL.filter(x => (!irk.length || irk.includes(norm(x.irk))) && (!cins.length || cins.includes(norm(x.cinsiyet))) && (!dur.length || dur.includes(status(x)))).sort((a, b) => rank(a) - rank(b));
      $("#count").textContent = `${f.length} yavru listeleniyor`;
      grid.innerHTML = f.length ? f.map(card).join("") : emptyBox(ALL.length ? "Bu seçime uygun yavru şu an yok" : "Yeni yavrularımız çok yakında burada", irk.length === 1 ? irk[0] : "");
    };
    box.onchange = draw;
    $("#reset").onclick = () => { $$("input", box).forEach(i => i.checked = false); draw(); };
    $("#ftoggle").onclick = () => box.classList.toggle("open");
    draw();
  }

  if (PAGE === "detail") {
    const qs = new URLSearchParams(location.search), k = document.body.dataset.kod || qs.get("k");
    if (!document.body.dataset.kod && k && !qs.get("s")) { location.replace("/ilan/" + encodeURIComponent(k)); return; }
    const x = ALL.find(o => o.kod === k), root = $("#detail");
    if (!x) {
      root.innerHTML = emptyBox("Bu ilan bulunamadı veya yayından kaldırıldı");
      $("#similar").innerHTML = ALL.filter(o => status(o) !== "sold").slice(0, 3).map(card).join("");
      return;
    }
    const st = status(x), title = x.isim ? `${x.isim} – ${x.irk}` : `${x.irk} Yavru`;
    if (!document.body.dataset.kod) document.title = `${title} | Yavru Vadisi`;
    $("#crumb-name").textContent = title;
    const P = pics(x, 1400), msg = `Merhaba, sitenizdeki ${title} ilanı hakkında bilgi almak istiyorum. (${location.href})`;
    const rows = [["Irk", x.irk], ["Cinsiyet", x.cinsiyet], ["Doğum tarihi", trDate(x.dogum)], ["Yaş", age(x.dogum)], ["Renk", x.renk], ["Aşı / uygulama", x.asi], ["Sağlık", x.not], ["Mikroçip", x.cip], ["Bulunduğu yer", x.konum], ["Durum", STATUS_TXT[st]]].filter(r => r[1]);
    root.innerHTML = `
      <div class="gal">
        <div class="main" id="gmain" ${P[0] ? `style="background-image:url('${esc(P[0])}')"` : ""}>${P[0] ? "" : `<div style="display:grid;place-items:center;height:100%">${PAW}</div>`}${P.length > 1 ? `<button class="arr p" aria-label="Önceki">‹</button><button class="arr n" aria-label="Sonraki">›</button>` : ""}</div>
        ${P[0] ? `<p class="fine" style="margin-top:8px">Fotoğraflar ışık ve arka plan için düzenlenmiştir.</p>` : ""}${P.length > 1 ? `<div class="thumbs">${P.map((p, i) => `<button class="${i ? "" : "on"}" style="background-image:url('${esc(img(p, 300) || p)}')" data-i="${i}" aria-label="Fotoğraf ${i + 1}"></button>`).join("")}</div>` : ""}
      </div>
      <div class="info">
        <span class="badge ${st}" style="position:static;display:inline-block;margin-bottom:12px">${STATUS_TXT[st]}</span>
        <h1>${esc(x.isim || x.irk + " Yavru")}</h1>${x.isim ? `<div class="sub">${esc(x.irk)}</div>` : ""}
        <div class="chips">${[x.cinsiyet && sexIcon(x.cinsiyet) + x.cinsiyet, age(x.dogum), x.renk, x.konum].filter(Boolean).map(c => `<span>${esc(c)}</span>`).join("")}</div>
        ${st !== "sold" ? (price(x.fiyat) ? `<div class="price">${price(x.fiyat)}</div>` : `<div class="ask" style="font-size:16px;margin:4px 0 14px">${st === "order" ? "Güncel yavru ve fiyat için mesaj gönderin" : "Fiyat için mesaj gönderin"}</div>`) : ""}
        ${x.aciklama || x.not ? `<p class="desc">${esc(x.aciklama || x.not)}</p>` : ""}
        <div class="acts">
          ${st === "sold" ? `<a class="btn btn-main" href="/yavrularimiz">Diğer yavrulara bakın</a>` : `<a class="btn btn-wa" href="${wa(st === "order" ? `Merhaba, ${x.irk} yavru arıyorum. Güncel yavrularınız ve fiyat hakkında bilgi alabilir miyim? (${location.href})` : msg)}" target="_blank" rel="noopener">${WAI}WhatsApp ile Bilgi Al</a>
          <a class="btn btn-line" href="${wa(`Merhaba, ${title} ilanındaki yavruyu görüntülü görüşmeyle görmek istiyorum. (${location.href})`)}" target="_blank" rel="noopener">Görüntülü görüşme iste</a>`}
          ${x.video && /^https?:/.test(x.video) ? `<a class="btn btn-line" href="${esc(x.video)}" target="_blank" rel="noopener">▶ Videosunu izle</a>` : ""}
        </div>
      </div>`;
    const PA = [["Annesi", img(x.anne, 900)], ["Babası", img(x.baba, 900)]].filter(r => r[1]);
    const pb = $("#parents");
    if (pb) { if (PA.length) { pb.innerHTML = `<h3>Anne ve babası</h3><p class="fine">Yavrunun yetişkinlikte nasıl görüneceğine dair en iyi fikir anne ve babasından gelir.</p><div class="pgrid">${PA.map(r => `<figure><div class="ph" style="background-image:url('${esc(r[1])}')"></div><figcaption>${r[0]}</figcaption></figure>`).join("")}</div>`; pb.hidden = false; } else pb.hidden = true; }
    $("#ptable").innerHTML = rows.map(r => `<tr><td>${r[0]}</td><td>${esc(r[1])}</td></tr>`).join("");
    const f = $("form[data-wa]"); if (f) f.dataset.wa = `Merhaba, ${title} ilanı hakkında bilgi almak istiyorum. (${location.href})`;
    let gi = 0; const main = $("#gmain");
    const go = i => { gi = (i + P.length) % P.length; main.style.backgroundImage = `url('${P[gi]}')`; $$(".thumbs button").forEach((b, j) => b.classList.toggle("on", j === gi)); };
    $$(".thumbs button").forEach(b => b.onclick = () => go(+b.dataset.i));
    $(".arr.p", main)?.addEventListener("click", e => { e.stopPropagation(); go(gi - 1); });
    $(".arr.n", main)?.addEventListener("click", e => { e.stopPropagation(); go(gi + 1); });
    main.onclick = () => openLB(P, gi);
    const sim = ALL.filter(o => o !== x && status(o) !== "sold").sort((a, b) => (norm(b.irk) === norm(x.irk)) - (norm(a.irk) === norm(x.irk))).slice(0, 3);
    $("#similar").innerHTML = sim.length ? sim.map(card).join("") : emptyBox("Yakında yeni yavrular eklenecek", x.irk);
  }
}
init();

/* Daha önce yuvalananlar (tablodaki "Yuvalananlar" sekmesi) */
(async () => {
  const sec = $("#homes"); if (!sec) return;
  try {
    const t = await fetch(`https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json&headers=1&sheet=Yuvalananlar&t=${Date.now()}`).then(r => r.text());
    const j = JSON.parse(t.slice(t.indexOf("{"), t.lastIndexOf("}") + 1));
    const items = j.table.rows.map(r => (r.c || []).map(c => c ? String(c.f ?? c.v ?? "").trim() : "")).filter(r => img(r[0]));
    if (!items.length) return;
    const tile = r => `<figure class="home-tile"><div class="ph" style="background-image:url('${esc(img(r[0], 600))}')"></div><figcaption><b>${esc(r[1] || "Yavru Vadisi ailesi")}</b>${r[2] ? `<span>${esc(r[2])}</span>` : ""}${r[3] ? `<q>${esc(r[3])}</q>` : ""}</figcaption></figure>`;
    const html = items.map(tile).join("");
    $("#homes-track").innerHTML = html + html;
    $("#homes-track").style.animationDuration = Math.max(25, items.length * 6) + "s";
    sec.hidden = false;
  } catch (e) { console.warn(e); }
})();

/* Çerez onayı (KVKK) */
(() => {
  let c = null; try { c = localStorage.getItem("yv_consent"); } catch (e) {}
  if (c) return;
  const b = document.createElement("div"); b.className = "cookie";
  b.innerHTML = '<p>Reklamlarımızın etkisini ölçmek için Google çerezlerini kullanmak istiyoruz. <a href="/gizlilik">Ayrıntılar</a></p><div><button data-c="denied">Reddet</button><button data-c="granted" class="ok">Kabul et</button></div>';
  b.onclick = e => {
    const v = e.target.dataset && e.target.dataset.c; if (!v) return;
    try { localStorage.setItem("yv_consent", v); } catch (x) {}
    if (v === "granted" && window.gtag) gtag("consent", "update", { ad_storage: "granted", ad_user_data: "granted", ad_personalization: "granted", analytics_storage: "granted" });
    b.remove();
  };
  document.body.appendChild(b);
})();
