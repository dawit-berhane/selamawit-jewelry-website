// Shared layout, language switching and page logic.
(function () {
  const S = window.SHOP;
  const P = window.PRODUCTS;
  const LANGS = [["en", "EN"], ["am", "አማርኛ"], ["ti", "ትግርኛ"]];
  let lang = localStorage.getItem("lang") || "en";

  const t = (k) => (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const money = (n) => (n == null || !S.showPrices) ? t("price.call") :
    new Intl.NumberFormat("en-US", { style: "currency", currency: S.currency, maximumFractionDigits: 0 }).format(n);
  const wa = (msg) => `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(msg)}`;
  let page = "";

  const ICON = {
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5.3-.5c.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zm8.4-18.2A11.8 11.8 0 0 0 1.7 17.8L0 24l6.3-1.7A11.8 11.8 0 0 0 23.8 12c0-3.2-1.2-6.1-3.4-8.4z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
    gem: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M12 21 8 9l4-6 4 6z"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
    ruler: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21.3 8.7 8.7 21.3a1 1 0 0 1-1.4 0l-4.6-4.6a1 1 0 0 1 0-1.4L15.3 2.7a1 1 0 0 1 1.4 0l4.6 4.6a1 1 0 0 1 0 1.4z"/><path d="m7.5 10.5 2 2M10.5 7.5l2 2M13.5 4.5l2 2M4.5 13.5l2 2"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>'
  };
  const LOGO = `<img class="brand-mark" src="images/logo.png" alt="Selamawit logo">`;
  const LOGO_OLD = `<svg class="brand-mark" viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e9cf86"/><stop offset="1" stop-color="#8f6d22"/></linearGradient></defs>
    <circle cx="20" cy="20" r="19" fill="none" stroke="url(#lg)" stroke-width="1.5"/><path d="M12 15h16l4 5-12 12L8 20z" fill="none" stroke="url(#lg)" stroke-width="1.6"/><path d="M8 20h24M20 32l-4-12 4-5 4 5z" fill="none" stroke="url(#lg)" stroke-width="1.2"/></svg>`;

  // ---------- Layout ----------
  function renderLayout() {
    const nav = [["index.html", "nav.home", "home"], ["catalog.html?c=diamond", "nav.diamonds", "diamond"],
      ["catalog.html?c=gold", "nav.gold", "gold"], ["visit.html", "nav.visit", "visit"], ["contact.html", "nav.contact", "contact"]];
    const current = page === "catalog" ? (new URLSearchParams(location.search).get("c") || "") : page;
    $("#site-header").innerHTML = `
      <div class="topbar"><div class="container">
        <span class="hide-sm">${t("top.visit")} · <a href="tel:${S.phoneLink}">${S.phoneDisplay}</a></span>
        <div class="lang-switch">${LANGS.map(([c, l]) => `<button data-lang="${c}" class="${c === lang ? "active" : ""}">${l}</button>`).join("")}</div>
      </div></div>
      <header class="site-header"><div class="container">
        <a class="brand" href="index.html">${LOGO}<span class="brand-name">${S.name}<small>${S.tagline}</small></span></a>
        <nav class="nav" id="nav">${nav.map(([h, k, id]) => `<a href="${h}" class="${id === current ? "active" : ""}">${t(k)}</a>`).join("")}</nav>
        <div class="header-cta">
          <a class="btn btn-whatsapp btn-sm" href="${wa("Hello Selamawit, I have a question.")}" target="_blank" rel="noopener">${ICON.wa}<span class="btn-text">${t("cta.whatsapp")}</span></a>
          <button class="menu-toggle" aria-label="Menu" id="menuBtn"><span></span><span></span><span></span></button>
        </div>
      </div></header>`;

    $("#site-footer").innerHTML = `
      <footer class="site-footer"><div class="container">
        <div class="cols">
          <div><a class="brand" href="index.html">${LOGO}<span class="brand-name">${S.name}<small>${S.tagline}</small></span></a>
            <p style="margin-top:1rem">${t("footer.about")}</p></div>
          <div><h4>${t("footer.shop")}</h4><ul>
            <li><a href="catalog.html?c=diamond&type=engagement">${t("type.engagement")}</a></li>
            <li><a href="catalog.html?c=diamond">${t("nav.diamonds")}</a></li>
            <li><a href="catalog.html?c=gold">${t("nav.gold")}</a></li>
            <li><a href="catalog.html?c=gold&type=cross">${t("type.cross")}</a></li></ul></div>
          <div><h4>${t("footer.help")}</h4><ul>
            <li><a href="visit.html">${t("nav.visit")}</a></li>
            <li><a href="contact.html">${t("nav.contact")}</a></li>
            <li><a href="tel:${S.phoneLink}">${S.phoneDisplay}</a></li>
            <li><a href="mailto:${S.email}">${S.email}</a></li></ul></div>
          <div><h4>${t("footer.follow")}</h4><ul>
            <li><a href="${S.instagram}" target="_blank" rel="noopener">Instagram</a></li>
            <li><a href="${S.tiktok}" target="_blank" rel="noopener">TikTok</a></li>
            <li><a href="${S.facebook}" target="_blank" rel="noopener">Facebook</a></li></ul></div>
        </div>
        <div class="legal"><span>© ${new Date().getFullYear()} ${S.name} ${S.tagline}. ${t("footer.rights")}</span><span>${t("footer.prototype")}</span></div>
      </div></footer>
      <a class="wa-float" href="${wa("Hello Selamawit, I have a question.")}" target="_blank" rel="noopener" aria-label="WhatsApp">${ICON.wa}</a>`;

    $$(".lang-switch button").forEach(b => b.onclick = () => { lang = b.dataset.lang; localStorage.setItem("lang", lang); render(); });
    $("#menuBtn").onclick = () => $("#nav").classList.toggle("open");
    document.documentElement.lang = lang;
  }

  // Translate static elements marked with data-i18n
  function applyStatic() { $$("[data-i18n]").forEach(el => el.textContent = t(el.dataset.i18n)); }

  // ---------- Product card ----------
  function card(p) {
    const meta = p.collection === "diamond"
      ? `${p.carat.toFixed(2)} ct · ${p.shape} · ${p.karat} ${p.metal}`
      : `${p.karat} ${p.metal} · ${p.weight} g`;
    return `<a class="card" href="product.html?id=${p.id}">
      <div class="thumb">${productImage(p)}${p.badge ? `<span class="badge">${p.badge}</span>` : ""}</div>
      <div class="body"><span class="meta">${meta}</span><span class="name">${p.name}</span>
      <span class="price ${p.price == null || !S.showPrices ? "call" : ""}">${money(p.price)}</span></div></a>`;
  }

  // ---------- Home ----------
  function renderHome() {
    const heroP = { id: "hero", collection: "diamond", type: "engagement", metal: "Yellow Gold", name: "Diamond ring" };
    $("#hero-art").innerHTML = `<img src="images/traditional-gold-set.jpg" alt="21K traditional gold set">`;
    $("#hero-actions").innerHTML = `
      <a class="btn" href="catalog.html?c=diamond">${t("cta.browseDiamonds")}</a>
      <a class="btn btn-outline" href="catalog.html?c=gold">${t("cta.browseGold")}</a>`;
    $("#trust").innerHTML = `<div>${ICON.shield}${t("trust.certified")}</div><div>${ICON.gem}${t("trust.gold")}</div><div>${ICON.ruler}${t("trust.custom")}</div>`;

    const cats = [["diamond", "engagement"], ["diamond", "earrings"], ["diamond", "bracelet"], ["gold", "necklace"], ["gold", "cross"], ["gold", "bracelet"], ["gold", "set"]];
    $("#cat-grid").innerHTML = cats.map(([c, ty]) => {
      const sample = P.find(p => p.collection === c && p.type === ty && p.images.length) || P.find(p => p.collection === c && p.type === ty) || P[0];
      const n = P.filter(p => p.collection === c && p.type === ty).length;
      return `<a class="cat-tile" href="catalog.html?c=${c}&type=${ty}"><div class="thumb">${productImage(sample)}</div>
        <strong>${t("type." + ty)}</strong><span>${t(c === "diamond" ? "nav.diamonds" : "nav.gold")} · ${n}</span></a>`;
    }).join("");

    const dArt = jewelryArt({ id: "x1", collection: "diamond", type: "engagement", metal: "White Gold", name: "" }).replace(/<rect width="200" height="200"[^>]*\/>/, "");
    const gArt = jewelryArt({ id: "x2", collection: "gold", type: "cross", metal: "Yellow Gold", name: "" }).replace(/<rect width="200" height="200"[^>]*\/>/, "");
    $("#promos").innerHTML = `
      <a class="promo diamond" href="catalog.html?c=diamond"><img class="promo-bg" src="images/engagement-white-pave.webp" alt="">
        <h3>${t("home.diamondPromoTitle")}</h3><p>${t("home.diamondPromoText")}</p><span class="btn btn-sm">${t("cta.browseDiamonds")}</span></a>
      <a class="promo gold" href="catalog.html?c=gold"><img class="promo-bg" src="images/traditional-gold-set.jpg" alt="">
        <h3>${t("home.goldPromoTitle")}</h3><p>${t("home.goldPromoText")}</p><span class="btn btn-sm">${t("cta.browseGold")}</span></a>`;

    const byPhoto = (a, b) => (b.images.length ? 1 : 0) - (a.images.length ? 1 : 0);
    const feat = (c) => P.filter(p => p.featured && p.collection === c).sort(byPhoto).slice(0, 4);
    $("#featured").innerHTML = [...feat("diamond"), ...feat("gold")].map(card).join("");
    $("#cta-actions").innerHTML = `
      <a class="btn btn-whatsapp" href="${wa("Hello Selamawit, I would like a live video viewing.")}" target="_blank" rel="noopener">${ICON.wa}${t("cta.whatsapp")}</a>
      <a class="btn btn-outline" href="tel:${S.phoneLink}">${ICON.phone}${t("cta.callUs")}</a>`;
  }

  // ---------- Catalog ----------
  const state = { c: "", type: "", metal: "", karat: "", shape: "", min: "", max: "", cmin: "", sort: "featured" };
  function renderCatalog() {
    const q = new URLSearchParams(location.search);
    if (!renderCatalog.init) {
      Object.keys(state).forEach(k => { if (q.get(k)) state[k] = q.get(k); });
      renderCatalog.init = true;
    }
    const titleKey = state.c === "diamond" ? "diamonds" : state.c === "gold" ? "gold" : "all";
    $("#cat-title").textContent = t(`catalog.${titleKey}Title`);
    $("#cat-text").textContent = t(`catalog.${titleKey}Text`);
    $("#crumb").innerHTML = `<a href="index.html">${t("nav.home")}</a> / ${t(`catalog.${titleKey}Title`)}`;
    $("#tabs").innerHTML = [["", "all"], ["diamond", "nav.diamonds"], ["gold", "nav.gold"]]
      .map(([c, k]) => `<a href="#" data-c="${c}" class="${state.c === c ? "active" : ""}">${t(k)}</a>`).join("");
    $$("#tabs a").forEach(a => a.onclick = (e) => { e.preventDefault(); Object.assign(state, { c: a.dataset.c, type: "", shape: "", karat: "", metal: "", cmin: "" }); sync(); renderCatalog(); });

    const pool = P.filter(p => !state.c || p.collection === state.c);
    const uniq = (f) => [...new Set(pool.map(f).filter(Boolean))];
    const group = (key, label, values, fmt = (v) => v) => values.length < 2 ? "" : `
      <div class="filter-group"><h4>${t(label)}</h4><div class="chips">
        <button class="chip ${!state[key] ? "active" : ""}" data-k="${key}" data-v="">${t("all")}</button>
        ${values.map(v => `<button class="chip ${state[key] === String(v) ? "active" : ""}" data-k="${key}" data-v="${v}">${fmt(v)}</button>`).join("")}
      </div></div>`;

    $("#filters").innerHTML =
      group("type", "filter.type", uniq(p => p.type), v => t("type." + v)) +
      group("metal", "filter.metal", uniq(p => p.metal)) +
      group("karat", "filter.karat", uniq(p => p.karat).sort()) +
      (state.c !== "gold" ? group("shape", "filter.shape", uniq(p => p.shape)) : "") +
      (state.c !== "gold" ? group("cmin", "filter.carat", ["0.5", "1", "2"], v => `${v}+ ct`) : "") +
      (S.showPrices ? `<div class="filter-group"><h4>${t("filter.price")}</h4><div class="range-row">
        <input type="number" id="pmin" placeholder="${t("filter.min")}" value="${state.min}" min="0">
        <input type="number" id="pmax" placeholder="${t("filter.max")}" value="${state.max}" min="0"></div></div>` : "") +
      `<div class="filter-group"><button class="link-reset" id="reset" style="margin-top:0">${t("filter.reset")}</button></div>`;

    $$("#filters .chip").forEach(b => b.onclick = () => { state[b.dataset.k] = b.dataset.v; sync(); renderCatalog(); });
    if (S.showPrices) {
      $("#pmin").onchange = (e) => { state.min = e.target.value; sync(); renderCatalog(); };
      $("#pmax").onchange = (e) => { state.max = e.target.value; sync(); renderCatalog(); };
    }
    $("#reset").onclick = () => { Object.assign(state, { type: "", metal: "", karat: "", shape: "", min: "", max: "", cmin: "" }); sync(); renderCatalog(); };

    let list = pool.filter(p =>
      (!state.type || p.type === state.type) && (!state.metal || p.metal === state.metal) &&
      (!state.karat || p.karat === state.karat) && (!state.shape || p.shape === state.shape) &&
      (!state.cmin || (p.carat || 0) >= +state.cmin) &&
      (!S.showPrices || !state.min || (p.price != null && p.price >= +state.min)) &&
      (!S.showPrices || !state.max || (p.price != null && p.price <= +state.max)));
    const pv = (p) => p.price == null ? Infinity : p.price;
    if (!S.showPrices && (state.sort === "low" || state.sort === "high")) state.sort = "featured";
    if (state.sort === "low") list.sort((a, b) => pv(a) - pv(b));
    if (state.sort === "high") list.sort((a, b) => (b.price ?? Infinity) - (a.price ?? Infinity));
    if (state.sort === "carat") list.sort((a, b) => (b.carat || 0) - (a.carat || 0));
    if (state.sort === "featured") list.sort((a, b) => ((b.featured ? 2 : 0) + (b.images.length ? 1 : 0)) - ((a.featured ? 2 : 0) + (a.images.length ? 1 : 0)));

    $("#count").textContent = `${list.length} ${t("count.items")}`;
    $("#sort").innerHTML = (S.showPrices ? ["featured", "low", "high", "carat"] : ["featured", "carat"]).map(s => `<option value="${s}" ${state.sort === s ? "selected" : ""}>${t("sort." + s)}</option>`).join("");
    $("#sort").onchange = (e) => { state.sort = e.target.value; sync(); renderCatalog(); };
    $("#filterBtn").textContent = t("filter.show");
    $("#filterBtn").onclick = () => $("#filters").classList.toggle("open");
    $("#grid").innerHTML = list.length ? list.map(card).join("") : `<div class="empty" style="grid-column:1/-1">${t("empty")}</div>`;
  }
  function sync() {
    const q = new URLSearchParams();
    Object.entries(state).forEach(([k, v]) => { if (v && !(k === "sort" && v === "featured")) q.set(k, v); });
    history.replaceState(null, "", "catalog.html" + (q.toString() ? "?" + q : ""));
    renderLayout();
  }

  // ---------- Product detail ----------
  function renderProduct() {
    const id = new URLSearchParams(location.search).get("id");
    const p = P.find(x => x.id === id) || P[0];
    document.title = `${p.name} | ${S.name} ${S.tagline}`;
    const colKey = p.collection === "diamond" ? "nav.diamonds" : "nav.gold";
    const n = Math.max(4, p.images.length);
    const rows = p.collection === "diamond"
      ? [["spec.carat", p.carat.toFixed(2) + " ct"], ["spec.shape", p.shape], ["spec.color", p.color], ["spec.clarity", p.clarity], ["spec.cut", p.cut], ["spec.metal", `${p.karat} ${p.metal}`]]
      : [["spec.karat", p.karat], ["spec.metal", p.metal], ["spec.weight", p.weight + " g"]];
    rows.push(["spec.sku", p.id.toUpperCase()]);
    const msg = `Hello Selamawit, I'm interested in: ${p.name} (Item #${p.id.toUpperCase()}). Is it available?\n${location.href}`;

    $("#pdp").innerHTML = `
      <div class="gallery"><div class="main" id="mainImg">${productImage(p, 0)}</div>
        <div class="thumbs">${Array.from({ length: Math.min(n, 4) }, (_, i) => `<button data-i="${i}" class="${i === 0 ? "active" : ""}">${productImage(p, i)}</button>`).join("")}</div></div>
      <div>
        <div class="breadcrumb"><a href="index.html">${t("nav.home")}</a> / <a href="catalog.html?c=${p.collection}">${t(colKey)}</a> / <a href="catalog.html?c=${p.collection}&type=${p.type}">${t("type." + p.type)}</a></div>
        <span class="eyebrow">${t(colKey)} · ${t("type." + p.type)}</span>
        <h1 style="font-size:clamp(1.8rem,3.5vw,2.6rem)">${p.name}</h1>
        <div class="price ${p.price == null || !S.showPrices ? "call" : ""}">${money(p.price)}</div>
        <p class="desc">${p.desc}</p>
        <div class="actions">
          <a class="btn btn-whatsapp full" href="${wa(msg)}" target="_blank" rel="noopener">${ICON.wa}${t("cta.request")}</a>
          <a class="btn" href="tel:${S.phoneLink}">${ICON.phone}${t("cta.call")}</a>
          <a class="btn btn-outline" href="${S.mapsLink}" target="_blank" rel="noopener">${ICON.pin}${t("cta.directions")}</a>
        </div>
        <table class="specs">${rows.map(([k, v]) => `<tr><td>${t(k)}</td><td>${v}</td></tr>`).join("")}</table>
        <div class="note">${ICON.info}<span>${t("pdp.note")}</span></div>
      </div>`;
    $$(".thumbs button").forEach(b => b.onclick = () => {
      $$(".thumbs button").forEach(x => x.classList.remove("active")); b.classList.add("active");
      $("#mainImg").innerHTML = productImage(p, +b.dataset.i);
    });
    $("#related-title").textContent = t("pdp.related");
    $("#related").innerHTML = P.filter(x => x.collection === p.collection && x.id !== p.id)
      .sort((a, b) => (b.type === p.type) - (a.type === p.type)).slice(0, 4).map(card).join("");
  }

  // ---------- Visit ----------
  function renderVisit() {
    $("#info").innerHTML = `
      <div class="info-card">${ICON.pin}<h3>${t("visit.address")}</h3><p>${S.address}</p>
        <a class="btn btn-sm btn-outline" style="margin-top:1rem" href="${S.mapsLink}" target="_blank" rel="noopener">${t("cta.directions")}</a></div>
      <div class="info-card">${ICON.clock}<h3>${t("visit.hours")}</h3>
        <table class="hours">${S.hours.map(([d, h]) => `<tr><td>${d}</td><td>${h}</td></tr>`).join("")}</table></div>
      <div class="info-card">${ICON.phone}<h3>${t("visit.contact")}</h3><p><a href="tel:${S.phoneLink}">${S.phoneDisplay}</a></p>
        <p><a href="mailto:${S.email}">${S.email}</a></p>
        <a class="btn btn-sm btn-whatsapp" style="margin-top:1rem" href="${wa("Hello Selamawit, I'd like to book a showroom visit.")}" target="_blank" rel="noopener">${ICON.wa}${t("cta.book")}</a></div>`;
    $("#map").innerHTML = `<iframe src="${S.mapsEmbed}" loading="lazy" title="Map"></iframe>`;
  }

  // ---------- Contact ----------
  function renderContact() {
    $("#contact-side").innerHTML = `
      <div class="info-card" style="margin-bottom:1rem">${ICON.phone}<h3>${t("cta.callUs")}</h3><p><a href="tel:${S.phoneLink}">${S.phoneDisplay}</a></p></div>
      <div class="info-card" style="margin-bottom:1rem">${ICON.mail}<h3>Email</h3><p><a href="mailto:${S.email}">${S.email}</a></p></div>
      <div class="info-card">${ICON.pin}<h3>${t("visit.address")}</h3><p>${S.address}</p></div>`;
    const sel = $("#f-interest");
    const keep = sel.value;
    sel.innerHTML = ["type.engagement", "nav.diamonds", "nav.gold", "type.set", "form.other"].map(k => `<option>${t(k)}</option>`).join("");
    if (keep) sel.value = keep;
    $("#f-submit").innerHTML = `${ICON.wa}${t("cta.send")}`;
    $("#contact-form").onsubmit = (e) => {
      e.preventDefault();
      const f = (id) => $(id).value.trim();
      const msg = `Hello Selamawit,\nName: ${f("#f-name")}\nPhone: ${f("#f-phone")}\nInterested in: ${f("#f-interest")}\nPreferred visit: ${f("#f-date") || "-"}\n\n${f("#f-message")}`;
      window.open(wa(msg), "_blank", "noopener");
    };
  }

  function render() {
    page = document.body.dataset.page;
    renderLayout();
    applyStatic();
    ({ home: renderHome, catalog: renderCatalog, product: renderProduct, visit: renderVisit, contact: renderContact }[page] || (() => {}))();
  }
  document.addEventListener("DOMContentLoaded", render);
})();
