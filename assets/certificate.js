/* Builds the certificate. Used by index.html (live preview) and by every page in players/. */
(function () {
  const pct = (v, of) => (v / of * 100).toFixed(3) + "%";
  const LOGOS = [ // file, alt text, x, y, width on the original artwork
    ["logo-rotary.png", "Rotary Club of Ulaanbaatar", 214.8, 29.5, 110.2],
    ["logo-rotaract.png", "Rotaract Club of Tsetsee Gung", 334.8, 29.6, 117.5],
    ["logo-interact.png", "Interact Club of Mongolia", 463.7, 28.6, 107.3],
    ["logo-unite-for-good.png", "Unite for Good", 602.3, 32.9, 51]
  ];
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  // Lines are SVG, not CSS backgrounds, so browsers always print them.
  const bar = cls => {
    const t = document.createElement("template");
    t.innerHTML = `<svg class="${cls}" aria-hidden="true"><rect width="100%" height="100%"/></svg>`;
    return t.content.firstChild;
  };
  const img = (src, cls, alt) => Object.assign(el("img", cls), { src, alt });

  window.buildCertificate = function (mount, player, base) {
    const E = window.EVENT, cert = el("div", "cert"), s = el("div", "cert-sheet");
    s.append(img(base + "certificate-background.jpg", "cert-art", ""), img(base + "frame.svg", "cert-art", ""));
    LOGOS.forEach(([f, alt, x, y, w]) => {
      const i = img(base + f, "cert-logo", alt);
      i.style.cssText = `left:${pct(x, 842.25)};top:${pct(y, 595.5)};width:${pct(w, 842.25)}`;
      s.append(i);
    });
    const name = el("p", "cert-name"), text = el("span"), id = el("p", "cert-id");
    name.append(text);
    s.append(el("h1", "cert-title", "Certificate Of Achievement"),
      el("p", "cert-lead", "This Award is Proudly Presented To"), name, bar("cert-rule"),
      el("p", "cert-citation", E.citation.replace("{team}", E.team)));
    E.signatures.forEach((g, i) => {
      const d = el("div", "cert-sign cert-sign-" + (i ? "right" : "left"));
      d.append(el("p", "cert-role", g.role), bar("cert-line"), el("p", "cert-signer", g.name));
      s.append(d);
    });
    s.append(id);
    cert.append(s);
    mount.replaceChildren(cert);

    // Long names shrink to stay on one line.
    function fit(value) {
      const now = text.textContent;
      name.style.setProperty("--fit", 1);
      text.textContent = value;
      const r = name.clientWidth / Math.max(1, text.offsetWidth);
      name.style.setProperty("--fit", Math.min(1, r * 0.98).toFixed(3));
      text.textContent = now;
    }
    let current = player, timer = 0;
    function show(p, decode) {
      current = p;
      cancelAnimationFrame(timer);
      fit(p.name);
      id.textContent = "Certificate ID: " + p.id;
      if (!decode) { text.textContent = p.name; return; }
      const chars = [...p.name], pool = "/\\<>[]#+=01", t0 = performance.now(), ms = 520;
      (function step(t) {
        const done = Math.max(0, (t - t0) / ms) * chars.length;
        text.textContent = chars.map((c, i) => i < done || c === " " ? c : pool[Math.random() * pool.length | 0]).join("");
        if (done < chars.length) timer = requestAnimationFrame(step); else text.textContent = p.name;
      })(t0);
    }
    show(player);
    if (document.fonts) document.fonts.ready.then(() => fit(current.name));
    return { show, clear() { cancelAnimationFrame(timer); text.textContent = "\u00a0"; } };
  };
})();
