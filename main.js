(function () {
  var S = window.SITE, T = window.I18N;
  var lang = localStorage.getItem("lang") || ((navigator.language || "en").slice(0,2) === "fr" ? "fr" : "en");
  var t = function (k) { return (T[lang] && T[lang][k]) || k; };

  var pages = [["home","/"],["about","/about"],["products","/products"],["suppliers","/suppliers"],["buyers","/buyers"],["contact","/contact"]];
  var here = document.body.dataset.page || "home";
  var wa = function (msg) { return "https://wa.me/" + S.whatsapp + "?text=" + encodeURIComponent(msg); };

  function header() {
    var links = pages.map(function (p) {
      return '<a href="' + p[1] + '" data-i18n="nav.' + p[0] + '"' + (p[0] === here ? ' aria-current="page"' : '') + '></a>';
    }).join("");
    return '<div class="wrap bar"><a class="brand" href="/" aria-label="' + S.name + '"><span class="brand-mark">O</span><span>Olymp<b>Fruits</b></span></a>' +
      '<nav id="nav" aria-label="Menu">' + links + '</nav>' +
      '<div class="tools"><button class="lang" id="lang" type="button" aria-label="Language"></button>' +
      '<button class="burger" id="burger" type="button" aria-expanded="false" aria-controls="nav" aria-label="Menu"><span></span><span></span></button></div></div>';
  }
  function footer() {
    var soc = Object.keys(S.social).filter(function (k) { return S.social[k]; })
      .map(function (k) { return '<a href="' + S.social[k] + '" rel="noopener" target="_blank">' + k + '</a>'; }).join("");
    return '<div class="wrap foot"><div><p class="brand-foot">Olymp<b>Fruits</b></p><p data-i18n="foot.about"></p><p>' + S.country + '</p></div>' +
      '<div><p class="foot-h" data-i18n="foot.links"></p>' + pages.map(function (p) { return '<a href="' + p[1] + '" data-i18n="nav.' + p[0] + '"></a>'; }).join("") + '</div>' +
      '<div><p class="foot-h">Contact</p><a href="' + wa(t("wa.msg")) + '" data-wa>' + S.whatsappDisplay + '</a><a href="mailto:' + S.email + '">' + S.email + '</a>' + soc + '</div></div>' +
      '<div class="wrap legal"><span>© ' + new Date().getFullYear() + ' ' + S.name + '. <span data-i18n="foot.rights"></span></span><span><a href="/legal" data-i18n="foot.legal"></a> · <a href="/privacy" data-i18n="foot.privacy"></a></span></div>';
  }

  document.getElementById("site-header").innerHTML = header();
  document.getElementById("site-footer").innerHTML = footer();
  var fab = document.createElement("a");
  fab.className = "wa-float"; fab.target = "_blank"; fab.rel = "noopener"; fab.setAttribute("data-wa", "");
  fab.innerHTML = '<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.100-1.500-1.100-2.800s.7-2 1-2.300c.2-.3.500-.3.700-.3h.5c.2 0 .4 0 .6.500l.8 2c.1.200.1.300 0 .500l-.4.600c-.1.100-.3.300-.1.600.7 1.200 1.600 2 2.800 2.600.3.200.5.100.7-.1l.8-1c.2-.3.400-.2.700-.1l1.900.9c.3.100.5.200.5.300.1.200.1.700-.1 1.300z"/></svg>';
  document.body.appendChild(fab);

  function apply() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll("[data-wa]").forEach(function (el) { el.href = wa(t("wa.msg")); });
    fab.setAttribute("aria-label", t("wa.float"));
    document.getElementById("lang").textContent = lang === "fr" ? "EN" : "FR";
  }
  function card(p) {
    return '<article class="card"><a class="ph" href="/product?id=' + p.id + '" style="background-image:url(/assets/images/' + p.img + ')" aria-label="' + p.id + '"></a><div class="card-b"><h3 data-i18n="p.' + p.id + '"></h3>' +
      '<p class="meta" data-i18n="prod.origin"></p><p class="meta av" data-i18n="avail.' + p.availability + '"></p>' +
      '<div class="row"><a class="btn btn-line" href="/product?id=' + p.id + '" data-i18n="pd.details"></a><a class="btn btn-line" href="/buyers?product=' + p.id + '" data-i18n="cta.quote"></a></div></div></article>';
  }
  function renderProducts(cat) {
    var box = document.getElementById("product-grid"); if (!box) return;
    var n = box.dataset.limit ? +box.dataset.limit : S.products.length;
    box.innerHTML = S.products.filter(function (p) { return !cat || cat === "all" || p.cat === cat; }).slice(0, n).map(card).join("");
  }
  function setupFilters() {
    var f = document.getElementById("filters"); if (!f) return;
    f.addEventListener("click", function (e) {
      var bt = e.target.closest("button"); if (!bt) return;
      f.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x === bt); });
      renderProducts(bt.dataset.cat); apply();
    });
  }
  function renderDetail() {
    var box = document.getElementById("product-detail"); if (!box) return;
    var id = new URLSearchParams(location.search).get("id");
    var p = S.products.filter(function (x) { return x.id === id; })[0];
    if (!p) { box.innerHTML = '<p data-i18n="pd.notfound"></p><a class="btn btn-line" href="/products" data-i18n="pd.back"></a>'; return; }
    document.title = p.id.charAt(0).toUpperCase() + p.id.slice(1) + " | OlympFruits";
    box.innerHTML = '<div class="ph big" style="background-image:url(/assets/images/' + p.img + ')"></div><div><h1 data-i18n="p.' + p.id + '"></h1>' +
      '<p class="lead" data-i18n="d.' + p.id + '"></p>' +
      '<dl class="facts"><dt data-i18n="pd.origin"></dt><dd data-i18n="pd.country"></dd><dt data-i18n="pd.avail"></dt><dd data-i18n="avail.' + p.availability + '"></dd></dl>' +
      '<p class="meta" data-i18n="pd.note"></p><p class="row" style="margin-top:22px"><a class="btn" href="/buyers?product=' + p.id + '" data-i18n="cta.quote"></a><a class="btn btn-line" href="/products" data-i18n="pd.back"></a></p></div>';
  }
  document.querySelectorAll("[data-cfg]").forEach(function (el) {
    var v = el.dataset.cfg.split(".").reduce(function (o, k) { return o && o[k]; }, S);
    if (!v && el.hasAttribute("data-optional")) { el.hidden = true; return; }
    el.textContent = v || "[…]"; if (!v) el.classList.add("todo");
  });
  var ci = document.getElementById("contact-info");
  if (ci) ci.innerHTML = '<h2 data-i18n="ct.info"></h2><p><strong>' + S.name + '</strong><br>' + S.country + '</p>' +
    '<p><a href="' + wa(t("wa.msg")) + '" data-wa target="_blank" rel="noopener">WhatsApp : ' + S.whatsappDisplay + '</a><br><a href="mailto:' + S.email + '">' + S.email + '</a></p>' +
    '<p>' + Object.keys(S.social).filter(function (k) { return S.social[k]; }).map(function (k) { return '<a href="' + S.social[k] + '" target="_blank" rel="noopener">' + k + '</a>'; }).join(" &nbsp; ") + '</p>';
  window.getLang = function () { return lang; }; window.applyLang = apply;
  renderProducts(); renderDetail(); setupFilters(); apply();

  document.getElementById("lang").addEventListener("click", function () {
    lang = lang === "fr" ? "en" : "fr"; localStorage.setItem("lang", lang); apply();
  });
  var b = document.getElementById("burger"), nav = document.getElementById("nav");
  b.addEventListener("click", function () {
    var o = nav.classList.toggle("open"); b.setAttribute("aria-expanded", o);
  });
})();
