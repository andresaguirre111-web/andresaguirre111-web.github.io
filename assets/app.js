/* Nítido · renderizador de demos. Cada página trae sus datos en <script id="data" type="application/json">. */
(function () {
  var b = JSON.parse(document.getElementById("data").textContent);
  var FONTS = {
    clinica: ["Plus+Jakarta+Sans:wght@400;600;800", "'Plus Jakarta Sans'", "'Plus Jakarta Sans'"],
    spa: ["Cormorant+Garamond:wght@500;700&family=Jost:wght@400;500;600", "'Cormorant Garamond'", "Jost"],
    taller: ["Barlow+Condensed:wght@600;800&family=Barlow:wght@400;500;600", "'Barlow Condensed'", "Barlow"],
    restaurante: ["Fraunces:wght@600;800&family=Manrope:wght@400;600", "Fraunces", "Manrope"],
    general: ["Outfit:wght@400;600;800", "Outfit", "Outfit"]
  };
  function e(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function img(name, w) {
    var src = (b.images || {})[name];
    if (!src) return "";
    if (/^(\/|\.\/|img\/)/.test(src)) return src;
    var u = encodeURIComponent(src.replace(/^https?:\/\//, "")).replace(/%2F/g, "/");
    return "https://wsrv.nl/?url=" + u + (name === "logo" ? "&h=160&output=png" : "&w=" + (w || 1200) + "&output=jpg&q=78");
  }
  var f = FONTS[b.kind] || FONTS.general, c = b.colors;
  document.head.insertAdjacentHTML("beforeend",
    '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=' + f[0] + '&display=swap">' +
    "<style>:root{--brand:" + c.brand + ";--dark:" + c.dark + ";--accent:" + (c.accent || c.brand) + ";--soft:" + c.soft +
    ";--hf:" + f[1] + ",sans-serif;--bf:" + f[2] + ",system-ui,sans-serif;--logo-h:" + (b.logo_h || 50) + "px;--radius:" + (b.radius || "12px") +
    ";--on-brand:" + (c.on_brand || "#fff") + ";--hero-ratio:" + (b.hero_ratio || "4/5") + ";--hero-pos:" + (b.hero_pos || "center") + "}</style>");
  document.title = b.name + " · " + b.title_suffix;

  var wa = b.whatsapp ? "https://wa.me/" + b.whatsapp + "?text=" + encodeURIComponent("Hola " + b.name + ", quisiera agendar una cita.") : null;
  var tel = (b.phones || [])[0];
  var WA = '<svg width="22" height="22" aria-hidden="true"><use href="#wa"/></svg>';
  var cta = wa ? '<a class="btn" href="' + e(wa) + '" target="_blank" rel="noopener">' + WA + "<span>" + e(b.cta || "Agendar por WhatsApp") + "</span></a>" : "";
  var call = tel ? '<a class="btn ghost" href="tel:' + e(tel.replace(/ /g, "")) + '">Llamar ' + e(tel) + "</a>" : "";
  var q = encodeURIComponent(b.name + ", " + b.address);
  function list(a, fn) { return (a || []).map(fn).join(""); }

  var html =
    '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="wa" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3a.5.5 0 0 0 0-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3Z"/></symbol></svg>' +
    '<div class="demo">Vista previa diseñada por <b>Nítido</b> para ' + e(b.name) + '. No es el sitio oficial.</div>' +
    '<header><div class="wrap nav"><a href="#inicio" aria-label="' + e(b.name) + '"><img src="' + e(img("logo")) + '" alt="' + e(b.name) + '"></a>' +
    '<nav aria-label="Principal"><a href="#servicios">Servicios</a><a href="#nosotros">Nosotros</a><a href="#visitanos">Ubicación</a><a href="#contacto">Contacto</a></nav>' +
    cta.replace('class="btn"', 'class="btn" style="padding:10px 18px;min-height:44px"') + "</div></header>" +
    '<main id="inicio"><div class="hero"><div class="wrap"><div><span class="eyebrow">' + e(b.eyebrow) + "</span><h1>" + e(b.headline) + '</h1><p class="lede">' + e(b.lede) +
    '</p><div class="ctas">' + cta + call + '</div><div class="facts">' + list(b.facts, function (x) { return "<div><strong>" + e(x[0]) + "</strong>" + e(x[1]) + "</div>"; }) +
    '</div></div><div class="hero-img"><img src="' + e(img(b.hero)) + '" alt="' + e(b.name) + '"></div></div></div>' +
    '<section id="servicios"><div class="wrap"><div class="head"><span class="eyebrow">Servicios</span><h2>' + e(b.services_title) + "</h2><p>" + e(b.services_lede) + '</p></div><div class="grid">' +
    list(b.services, function (s) { return '<article class="card"><span class="ico"></span><h3>' + e(s[0]) + "</h3>" + (s[1] ? "<p>" + e(s[1]) + "</p>" : "") + "</article>"; }) + "</div></div></section>" +
    '<section class="about" id="nosotros"><div class="wrap">' + (b.about_img ? '<img class="about-img" src="' + e(img(b.about_img)) + '" alt="' + e(b.name) + '">' : "") +
    '<div><span class="eyebrow">Nosotros</span><h2>' + e(b.about_title) + "</h2><p>" + e(b.about) + '</p><ul class="hl">' +
    list(b.highlights, function (h) { return '<li><i class="ck"></i><span>' + e(h) + "</span></li>"; }) + "</ul></div></div></section>" +
    ((b.gallery || []).length ? '<section><div class="wrap"><div class="head"><span class="eyebrow">Galería</span><h2>Conózcanos</h2></div><div class="gallery">' +
      list(b.gallery, function (g) { return '<img src="' + e(img(g, 900)) + '" alt="' + e(b.name) + '">'; }) + "</div></div></section>" : "") +
    '<section class="visit" id="visitanos"><div class="wrap"><div><span class="eyebrow">Visítenos</span><h2>Dónde estamos</h2><p class="addr">' + e(b.address) + "</p>" +
    ((b.hours || []).length ? '<ul class="hours">' + list(b.hours, function (h) { return "<li><span>" + e(h[0]) + "</span><strong>" + e(h[1]) + "</strong></li>"; }) + "</ul>" : "") +
    '<a class="btn ghost" href="https://www.google.com/maps/search/?api=1&query=' + q + '" target="_blank" rel="noopener">Cómo llegar</a></div>' +
    '<div class="map"><iframe title="Mapa de ' + e(b.name) + '" loading="lazy" src="https://www.google.com/maps?q=' + q + '&output=embed"></iframe></div></div></section>' +
    '<section class="contact" id="contacto"><div class="wrap"><h2>' + e(b.contact_title) + "</h2><p>" + e(b.contact_lede) + '</p><div class="ctas">' + cta + call + '</div><div class="meta">' +
    list(b.phones, function (p, i) { return (i ? " · " : "") + '<a href="tel:' + e(p.replace(/ /g, "")) + '">' + e(p) + "</a>"; }) +
    (b.email ? ' · <a href="mailto:' + e(b.email) + '">' + e(b.email) + "</a>" : "") + '</div><div class="socials">' +
    list(b.socials, function (s) { return '<a href="' + e(s[1]) + '" target="_blank" rel="noopener">' + e(s[0]) + "</a>"; }) + "</div></div></section></main>" +
    "<footer>© " + e(b.name) + ' · Diseño de muestra por <a href="/">Nítido</a></footer>' +
    (wa ? '<a class="float" href="' + e(wa) + '" target="_blank" rel="noopener" aria-label="Escribir por WhatsApp">' + WA + "</a>" : "");
  document.body.insertAdjacentHTML("afterbegin", html);
})();
