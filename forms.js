/* Formulaires Supplier / Buyer. Pour changer un champ : modifie la liste SPEC ci-dessous. */
(function () {
  var root = document.getElementById("form-root"); if (!root) return;
  var S = window.SITE, T = window.I18N, kind = root.dataset.form;
  var productOpts = S.products.map(function (p) { return [p.id, "p." + p.id]; });
  var SPEC = {
    supplier: [
      ["org","text",1],["contact","text",1],["wa","tel",1],["email","email",0],["region","text",1],["locality","text",0],
      ["products","text",1],["qty","number",1],["unit","select",1,[["kg","u.kg"],["t","u.t"],["carton","u.carton"],["piece","u.piece"]]],
      ["period","text",1],["notes","textarea",0]],
    contact: [["name","text",1],["email","email",1],["message","textarea",1]],
    buyer: [
      ["company","text",1],["contact","text",1],["country","text",1],["email","email",1],["wa","tel",0],
      ["product","select",1,productOpts],["qtyreq","text",1],["port","text",0],["incoterm","select",0,[["EXW","EXW"],["FOB","FOB"],["CIF","CIF"]]],
      ["delivery","text",0],["notes","textarea",0]]
  }[kind];
  var preset = new URLSearchParams(location.search).get("product");

  function field(f) {
    var n = f[0], id = "f-" + n, req = f[2] ? " required" : "", ctl;
    if (f[1] === "select") {
      ctl = '<select id="' + id + '" name="' + n + '"' + req + '><option value="" data-i18n="fl.choose"></option>' +
        f[3].map(function (o) { return '<option value="' + o[0] + '"' + (n === "product" && o[0] === preset ? " selected" : "") + ' data-i18n="' + o[1] + '"></option>'; }).join("") + '</select>';
    } else if (f[1] === "textarea") {
      ctl = '<textarea id="' + id + '" name="' + n + '" rows="4"></textarea>';
    } else {
      ctl = '<input id="' + id + '" name="' + n + '" type="' + f[1] + '"' + req + (f[1] === "number" ? ' min="0" step="any"' : "") + (n === "wa" ? ' autocomplete="tel" inputmode="tel"' : "") + '>';
    }
    return '<div class="f"><label for="' + id + '"><span data-i18n="fl.' + (n === "notes" ? "notes" : n) + '"></span>' + (f[2] ? "" : ' <small data-i18n="fl.opt"></small>') + '</label>' + ctl + '</div>';
  }
  root.innerHTML = '<form id="the-form" novalidate class="form">' + SPEC.map(field).join("") +
    '<div class="hp" aria-hidden="true"><label>Website<input name="website" tabindex="-1" autocomplete="off"></label></div>' +
    '<button class="btn" type="submit" data-i18n="fm.' + kind + '.btn"></button>' +
    '<p class="meta" data-i18n="' + (S.formEndpoint ? "fm.mail.note" : "fm.wa.note") + '"></p>' +
    (kind === "supplier" ? '<p class="meta" data-i18n="fm.photos.note"></p>' : "") +
    '<p id="status" class="status" role="status" aria-live="polite"></p></form>';
  window.applyLang();

  var form = document.getElementById("the-form"), status = document.getElementById("status");
  function say(key, cls) { status.className = "status " + (cls || ""); status.dataset.i18n = key; window.applyLang(); }
  function label(n) { return T[window.getLang()]["fl." + n]; }
  function waLink(text) { return "https://wa.me/" + S.whatsapp + "?text=" + encodeURIComponent(text); }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var data = new FormData(form);
    if (data.get("website")) return;                       // anti-spam : champ piège rempli par les robots
    if (!form.checkValidity()) { form.reportValidity(); return; }
    var lines = [T[window.getLang()]["wa." + { supplier: "sup", buyer: "buy", contact: "con" }[kind] + ".intro"]];
    SPEC.forEach(function (f) {
      var v = (data.get(f[0]) || "").toString().trim(); if (!v) return;
      if (f[1] === "select" && f[3] && f[0] !== "incoterm") { var o = f[3].filter(function (x) { return x[0] === v; })[0]; if (o) v = T[window.getLang()][o[1]] || v; }
      lines.push(label(f[0]) + " : " + v);
    });
    var text = lines.join("\n");

    if (!S.formEndpoint) { window.open(waLink(text), "_blank", "noopener"); return; }

    say("fm.sending");
    var body = { subject: lines[0] + " - " + S.name, message: text };
    SPEC.forEach(function (f) { body[label(f[0])] = data.get(f[0]); });
    if (S.formAccessKey) body.access_key = S.formAccessKey;
    fetch(S.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" }, body: JSON.stringify(body) })
      .then(function (r) { if (!r.ok) throw new Error(r.status); say("fm.ok", "ok"); form.reset();
        if (kind === "supplier") { var a = document.createElement("a"); a.className = "btn btn-line"; a.target = "_blank"; a.rel = "noopener"; a.href = waLink(T[window.getLang()]["wa.sup.intro"]); a.setAttribute("data-i18n", "fm.photos"); status.after(a); window.applyLang(); } })
      .catch(function () { say("fm.err", "bad"); var a = document.createElement("a"); a.className = "btn"; a.target = "_blank"; a.rel = "noopener"; a.href = waLink(text); a.textContent = "WhatsApp"; status.after(a); });
  });
})();
