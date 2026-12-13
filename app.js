(() => {
  "use strict";
  const D = window.PRESENTATION;
  const NODE_W = 1600, NODE_H = 900;      // 16:9: a chapter fills the screen
  const TITLE_W = 2400, TITLE_H = 1350;   // 16:9: the title carpet fills the screen
  const $ = (s, el = document) => el.querySelector(s);
  const h = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  // French typography: no line break before ! ? : ;
  const fr = (s) => String(s ?? "").replace(/ ([!?:;»])/g, " $1").replace(/« /g, "« ");
  // Flag emoji are not drawn on Windows: replace 🇭🇳 / 🇸🇻 with local SVG flags.
  const FLAGS = { hn: "media/flags/hn.svg", sv: "media/flags/sv.svg" };
  const FLAG_NAMES = { hn: "Honduras", sv: "Salvador" };
  const flagCodes = (s) => [...String(s ?? "").matchAll(/([\u{1F1E6}-\u{1F1FF}]{2})/gu)].map((m) => [...m[1]].map((c) => String.fromCharCode(c.codePointAt(0) - 0x1f1e6 + 97)).join(""));
  const flagify = (html) => html.replace(/([\u{1F1E6}-\u{1F1FF}]{2})/gu, (pair) => {
    const code = [...pair].map((c) => String.fromCharCode(c.codePointAt(0) - 0x1f1e6 + 97)).join("");
    return FLAGS[code] ? `<img class="flag" src="${FLAGS[code]}" alt="${code.toUpperCase()}">` : pair;
  });
  // keep "fabrique-t-on" on one line
  const rich = (s) => flagify(esc(fr(s))).replace(/(\S+-t-\S+)/g, '<span class="nw">$1</span>');

  const viewport = $("#viewport"), world = $("#world"), svg = $("#links");
  const root = document.documentElement;

  /* ---------------- Media availability (media/disponibles.js) ---------------- */
  const READY = Array.isArray(window.MEDIA_READY) ? new Set(window.MEDIA_READY) : null;
  const isReady = (src) => !!src && (!READY || READY.has(src));
  // optional: true  ->  the page only exists once its photo is in media/ (no placeholder)
  D.nodes.forEach((n) => { n.pages = (n.pages || []).filter((p) => !p.optional || isReady(p.src)); });

  /* ---------------- Speakers ---------------- */
  const SPK = D.speakers || {};
  const spkOf = (key) => (key && SPK[key] ? { key, ...SPK[key] } : null);
  const spkHTML = (key) => { const s = spkOf(key); return s ? `<span class="spk" style="--s:${s.color}">${flagify(esc(s.flag || ""))}<b>${esc(s.label)}</b></span>` : ""; };

  /* ---------------- Layout: chapters on an ellipse around the title ---------------- */
  // The ellipse grows or shrinks with the number of nodes: smallest scale where no node
  // (with its label above and dots below) overlaps another node or the title card.
  const N = D.nodes.length;
  (() => {
    const RX0 = 3500, RY0 = 2450, ANG0 = -145;
    const GAPX = 260, ABOVE = 360;
    const place = (k) => D.nodes.map((_, i) => {
      const a = (ANG0 + i * (360 / N)) * Math.PI / 180;
      return { x: Math.round(RX0 * k * Math.cos(a)), y: Math.round(RY0 * k * Math.sin(a)) };
    });
    const fits = (pts) => {
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        if (Math.abs(p.x) < (NODE_W + TITLE_W) / 2 + GAPX && Math.abs(p.y) < (NODE_H + TITLE_H) / 2 + ABOVE) return false;
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j];
          if (Math.abs(p.x - q.x) < NODE_W + GAPX && Math.abs(p.y - q.y) < NODE_H + ABOVE) return false;
        }
      }
      return true;
    };
    let k = 0.6;
    while (k < 4 && !fits(place(k))) k += 0.01;
    place(k * 1.05).forEach((p, i) => { D.nodes[i].x = p.x; D.nodes[i].y = p.y; });
  })();

  /* ---------------- Build title card ---------------- */
  /* the title card is drawn as a Holy Week sawdust carpet (alfombra) */
  const GOLD = "#e9b949", VIOLET = "#5a1f8e", CRIMSON = "#b3122e", INCENSE = "#f6efe2", PALM = "#5fb46f", LILAC = "#c99bff";
  function rosette(cx, cy, r) {
    let o = "";
    for (let k = 0; k < 8; k++) o += `<ellipse cx="${cx}" cy="${cy - r * 0.55}" rx="${r * 0.22}" ry="${r * 0.5}" fill="${k % 2 ? CRIMSON : GOLD}" transform="rotate(${k * 45} ${cx} ${cy})"/>`;
    return o + `<circle cx="${cx}" cy="${cy}" r="${r * 0.27}" fill="${PALM}"/><circle cx="${cx}" cy="${cy}" r="${r * 0.11}" fill="${INCENSE}"/>`;
  }
  function crossMark(cx, cy, k = 1) {
    return `<rect x="${cx - 13 * k}" y="${cy - 66 * k}" width="${26 * k}" height="${132 * k}" rx="${4 * k}" fill="${GOLD}"/>` +
           `<rect x="${cx - 44 * k}" y="${cy - 36 * k}" width="${88 * k}" height="${26 * k}" rx="${4 * k}" fill="${GOLD}"/>`;
  }
  function carpetSVG(W, H) {
    const band = (i, w, c, extra = "") => `<rect x="${i}" y="${i}" width="${W - 2 * i}" height="${H - 2 * i}" rx="${Math.max(10, 40 - i / 4)}" fill="none" stroke="${c}" stroke-width="${w}" ${extra}/>`;
    let o = `<svg class="carpet" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>
      <radialGradient id="cfield" cx="50%" cy="50%" r="65%"><stop offset="0" stop-color="#2e1150"/><stop offset=".65" stop-color="#1b0a2e"/><stop offset="1" stop-color="#12061f"/></radialGradient>
      <radialGradient id="cvig" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#0c0616" stop-opacity=".55"/><stop offset="1" stop-color="#0c0616" stop-opacity="0"/></radialGradient>
      <pattern id="cgrain" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="4" cy="5" r="1.6" fill="#fff" opacity=".07"/><circle cx="13" cy="12" r="1.2" fill="#fff" opacity=".05"/><circle cx="9" cy="16" r="1.1" fill="#000" opacity=".25"/></pattern>
      </defs>
      <rect width="${W}" height="${H}" rx="40" fill="url(#cfield)"/>`;
    o += band(46, 60, GOLD);
    const step = 110, e = 46;
    for (let x = e + 70; x <= W - e - 70; x += step) {
      for (const y of [e, H - e]) o += `<polygon points="${x},${y - 21} ${x + 21},${y} ${x},${y + 21} ${x - 21},${y}" fill="${VIOLET}"/><circle cx="${x + step / 2}" cy="${y}" r="7" fill="${CRIMSON}"/>`;
    }
    for (let y = e + 70; y <= H - e - 70; y += step) {
      for (const x of [e, W - e]) o += `<polygon points="${x},${y - 21} ${x + 21},${y} ${x},${y + 21} ${x - 21},${y}" fill="${VIOLET}"/><circle cx="${x}" cy="${y + step / 2}" r="7" fill="${CRIMSON}"/>`;
    }
    o += band(98, 16, CRIMSON) + band(128, 18, INCENSE, 'stroke-dasharray="0 44" stroke-linecap="round" opacity=".85"') + band(158, 4, GOLD, 'opacity=".7"');
    for (const [x, y] of [[245, 245], [W - 245, 245], [245, H - 245], [W - 245, H - 245]]) o += rosette(x, y, 72);
    o += crossMark(245, H / 2) + crossMark(W - 245, H / 2);
    o += `<rect x="160" y="160" width="${W - 320}" height="${H - 320}" rx="16" fill="url(#cgrain)"/>`;
    o += `<ellipse cx="${W / 2}" cy="${H / 2}" rx="${W * 0.36}" ry="${H * 0.36}" fill="url(#cvig)"/>`;
    return o + "</svg>";
  }
  function mandalaSVG() {
    let o = `<svg viewBox="-500 -500 1000 1000" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">`;
    o += `<circle r="485" fill="none" stroke="${GOLD}" stroke-width="10"/><circle r="455" fill="none" stroke="${GOLD}" stroke-width="3"/>`;
    for (let k = 0; k < 24; k++) o += `<ellipse cx="0" cy="-370" rx="30" ry="72" fill="${k % 2 ? GOLD : CRIMSON}" transform="rotate(${k * 15})"/>`;
    for (let k = 0; k < 36; k++) o += `<circle cx="0" cy="-270" r="9" fill="${INCENSE}" transform="rotate(${k * 10})"/>`;
    for (let k = 0; k < 16; k++) o += `<ellipse cx="0" cy="-170" rx="34" ry="78" fill="${k % 2 ? LILAC : VIOLET}" transform="rotate(${k * 22.5})"/>`;
    o += `<circle r="70" fill="${PALM}"/><circle r="28" fill="${INCENSE}"/>`;
    return o + "</svg>";
  }

  // chapter cover: the carpet runner's stencilled frame and its petal medallion
  const RW = 690, RH = 900;
  function runnerSVG(i) {
    const e = 40;
    let o = `<svg class="rframe" viewBox="0 0 ${RW} ${RH}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs><pattern id="rgrain${i}" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="3" cy="4" r="1.4" fill="#fff" opacity=".09"/><circle cx="11" cy="10" r="1.1" fill="#000" opacity=".28"/><circle cx="7" cy="14" r="1" fill="#fff" opacity=".06"/></pattern></defs>
      <rect width="${RW}" height="${RH}" fill="url(#rgrain${i})"/>
      <rect x="${e}" y="${e}" width="${RW - 2 * e}" height="${RH - 2 * e}" rx="14" fill="none" stroke="${GOLD}" stroke-width="34"/>
      <rect x="${e + 30}" y="${e + 30}" width="${RW - 2 * e - 60}" height="${RH - 2 * e - 60}" rx="8" fill="none" stroke="${CRIMSON}" stroke-width="8"/>
      <rect x="${e + 46}" y="${e + 46}" width="${RW - 2 * e - 92}" height="${RH - 2 * e - 92}" rx="6" fill="none" stroke="${INCENSE}" stroke-width="7" stroke-dasharray="0 26" stroke-linecap="round" opacity=".7"/>`;
    const step = 64;
    for (let x = e + 52; x <= RW - e - 40; x += step) for (const y of [e, RH - e]) o += `<polygon points="${x},${y - 12} ${x + 12},${y} ${x},${y + 12} ${x - 12},${y}" fill="${VIOLET}"/><circle cx="${x + step / 2}" cy="${y}" r="5" fill="${CRIMSON}"/>`;
    for (let y = e + 52; y <= RH - e - 40; y += step) for (const x of [e, RW - e]) o += `<polygon points="${x},${y - 12} ${x + 12},${y} ${x},${y + 12} ${x - 12},${y}" fill="${VIOLET}"/><circle cx="${x}" cy="${y + step / 2}" r="5" fill="${CRIMSON}"/>`;
    return o + "</svg>";
  }
  function medalSVG(i) {
    let o = `<svg viewBox="-100 -100 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">`;
    for (let k = 0; k < 12; k++) o += `<ellipse cx="0" cy="-70" rx="15" ry="28" style="fill:${k % 2 ? GOLD : "var(--c)"}" transform="rotate(${k * 30})"/>`;
    for (let k = 0; k < 24; k++) o += `<circle cx="0" cy="-44" r="3.2" fill="${INCENSE}" transform="rotate(${k * 15})"/>`;
    return o + `<circle r="36" fill="#140822" stroke="${GOLD}" stroke-width="4"/></svg>`;
  }

  const title = h("div", "title-card");
  title.style.width = TITLE_W + "px"; title.style.height = TITLE_H + "px";
  const route = D.route || [];
  const close = D.closing || {};
  title.innerHTML = carpetSVG(TITLE_W, TITLE_H) + `<div class="mandala">${mandalaSVG()}</div>` + `
    <div class="face intro">
      <div class="eyebrow">${rich(D.eyebrow)}</div>
      <h1>${(D.titleLines || [D.title]).map(rich).join("<br>")}</h1>
      ${D.subtitle ? `<div class="subtitle">${rich(D.subtitle)}</div>` : ""}
      ${route.length ? `<div class="route"><b>${rich(route[0])}</b><span class="plus">${rich(route[1] || "")}</span><b>${rich(route[2] || "")}</b></div>` : ""}
      <div class="name">${rich(D.author)}</div>
      ${D.meta ? `<div class="meta">${rich(D.meta)}</div>` : ""}
    </div>
    <div class="face outro hidden">
      <div class="eyebrow">${rich(D.author)}</div>
      ${close.title ? `<div class="subtitle">${rich(close.title)}</div>` : ""}
      ${close.lines ? `<div class="lines">${close.lines.map(rich).join("<br>")}</div>` : ""}
      <h1>${[].concat(close.big || "Merci !").map(rich).join("<br>")}</h1>
    </div>`;
  world.appendChild(title);

  /* ---------------- Build chapter nodes ---------------- */
  const phIcon = (p) => (p.type === "video" ? "🎬" : "📷");
  const phLabel = (p) => (p.type === "video" ? "Vidéo à venir" : "Photo à venir");
  const placeholderHTML = (p) => `
    <div class="ph-frame"></div>
    <div class="ph-body">
      <div class="ph-icon">${phIcon(p)}</div>
      <div class="ph-label">${phLabel(p)}</div>
      <div class="ph-text">${rich(p.placeholder || p.caption)}</div>
      <div class="ph-file">${esc(p.src)}</div>
    </div>`;

  const nodeEls = D.nodes.map((n, i) => {
    const el = h("div", "node");
    el.style.left = n.x + "px"; el.style.top = n.y + "px";
    el.style.setProperty("--c", n.color);
    el.dataset.i = i;

    // cover hero: the chapter's first real photo (or video poster); a drawn map or
    // illustration only when the chapter has no photo; none -> sawdust pattern
    const imgs = n.pages.map((p) => (p.type === "image" ? p.src : p.type === "zoom" || p.type === "youtube" ? p.poster : null)).filter(isReady);
    const hero = imgs.find((s) => !/\.svg$/i.test(s)) || imgs[0] || "";
    // a drawn carpet cover (tools/generar-portadas.py) wins: its motif is not shown anywhere else
    const art = isReady(`media/portada-${n.id}.svg`) ? `media/portada-${n.id}.svg` : "";
    el.innerHTML = `
      <div class="halo"></div>
      <div class="label">${n.emoji} ${rich(n.title)}</div>
      <div class="num">${i + 1}</div>
      <div class="stack"></div>
      <div class="book"></div>
      <div class="dots"></div>`;
    const book = $(".book", el);

    // a hyphenated word ("Jésus-Christ") never breaks at the end of a line
    const nobreak = (t) => t.replace(/([\p{L}’]+-[\p{L}]+)/gu, '<span class="nw">$1</span>');
    // page 0 = cover: a sawdust carpet runner (title, keywords) laid beside the photo;
    // "bullets" (if any) replace the keywords: a short readable list (5 at most)
    const cover = h("div", "page cover show");
    const who = flagCodes(n.kicker).length
      ? `<span class="flags">${flagCodes(n.kicker).filter((c) => FLAGS[c]).map((c) => `<span><img class="flag" src="${FLAGS[c]}" alt="">${FLAG_NAMES[c]}</span>`).join("")}</span>`
      : `<span class="theme">${rich(n.kicker)}</span>`;
    cover.innerHTML = `
      ${art ? `<img class="art" src="${esc(art)}" alt="" decoding="async">`
        : `<div class="hero${hero ? (/\.svg$/i.test(hero) ? " svg" : "") : " none"}">${hero ? `<img src="${esc(hero)}" alt="" loading="lazy" decoding="async">` : ""}</div>`}
      <div class="runner${art ? " on-art" : ""}${n.bullets ? " has-bul" + (n.bullets.length > 4 ? " dense" : "") : ""}">
        ${art ? "" : runnerSVG(i)}
        <div class="rin">
          <div class="medal">${medalSVG(i)}<b>${i + 1}</b></div>
          <div class="who">${who}</div>
          <h2${n.title.length > 30 ? ' class="long"' : ""}>${rich(n.title)}</h2>
          ${n.bullets ? `<ul class="bul">${n.bullets.map((b) => `<li><span>${nobreak(rich(b))}</span></li>`).join("")}</ul>`
            : n.chips ? `<ul class="keys">${n.chips.map((c) => `<li>${rich(c)}</li>`).join("")}</ul>` : ""}
        </div>
      </div>`;
    book.appendChild(cover);

    const total = n.pages.length;
    n.pages.forEach((p, k) => {
      const pg = h("div", "page");
      const count = `<span class="count">${k + 1} / ${total}</span>`;
      const cap = `<div class="cap"><span class="txt">${rich(p.caption)}</span>${count}</div>`;
      // flag: "hn" | "sv"  ->  badge with the country of this photo (top left)
      const flag = FLAG_NAMES[p.flag] ? `<div class="pflag"><img class="flag" src="${FLAGS[p.flag]}" alt="">${FLAG_NAMES[p.flag]}</div>` : "";
      if (p.type === "zoom") {
        // animated map: America -> Central America -> Honduras + El Salvador (see zoomPlay)
        pg.classList.add("zoompage");
        const z = p.zoom || {};
        const L = (k) => `<img class="zl z-${k}" data-src="media/zoom-${k}.svg" alt="" decoding="async">`;
        pg.innerHTML = `
          <div class="zmap" data-s="${+z.s || 1}" data-sm="${+z.sm || 1}">${L("a")}${L("m")}${L("b")}${L("hn")}${L("sv")}
            <img class="zv" data-src="media/zoom-villes.svg" alt="" decoding="async">
            <div class="zring"></div>
            ${["hn", "sv"].map((c) => (z[c] ? `<img class="zflag zf-${c}" src="${FLAGS[c]}" alt="${c.toUpperCase()}" style="left:${z[c][0]}%;top:${z[c][1]}%">` : "")).join("")}
          </div>${cap}`;   // starting state (the Americas) comes from the CSS
      } else if (p.type === "text") {
        pg.classList.add("textpage");
        pg.innerHTML = `
          <div class="emoji">${p.emoji || ""}</div>
          <div class="big">${rich(p.big)}</div>
          <div class="lines">${(p.lines || []).map(rich).join("<br>")}</div>${cap}`;
      } else if (p.type === "list") {
        pg.classList.add("listpage");
        if (p.small) pg.classList.add("small");
        pg.innerHTML = `
          <div class="list-head"><span class="emoji">${p.emoji || ""}</span><h3>${rich(p.title)}</h3></div>
          <ul>${(p.items || []).map((it) => `<li>${it.href ? `<a href="${esc(it.href)}" target="_blank" rel="noopener">${rich(it.text)}</a>` : rich(it.text)}</li>`).join("")}</ul>${cap}`;
      } else if (p.type === "youtube") {
        // embedded YouTube player, loaded only while its page is open (see ytLoad)
        pg.classList.add("yt");
        pg.innerHTML = `
          ${isReady(p.poster) ? `<img class="blur" data-src="${esc(p.poster)}" alt="">` : ""}
          <div class="ytframe" data-yt="${esc(p.id)}" data-start="${+p.start || 0}" data-end="${+p.end || 0}" data-title="${esc(p.caption)}">
            <div class="yt-off"><div class="yt-off-icon">📶</div><div>Vidéo YouTube : il faut Internet.</div></div>
            <div class="yt-hint">La vidéo ne démarre pas ? Le lien YouTube est dans les notes (N).</div>
          </div>
          <div class="ytshield"></div>
          <div class="badge-video">YOUTUBE</div>${flag}${cap}`;
      } else if (!isReady(p.src)) {
        pg.classList.add("ph");
        pg.innerHTML = placeholderHTML(p) + flag + cap;
      } else if (p.type === "video") {
        pg.classList.add("vid");
        const poster = isReady(p.poster) ? p.poster : "";
        pg.innerHTML = `
          ${poster ? `<img class="blur" data-src="${esc(poster)}" alt="">` : ""}
          <video class="media" data-src="${esc(p.src)}" poster="" playsinline controls muted preload="none"></video>
          <div class="playbtn"></div>
          <div class="badge-video">VIDÉO</div>${cap}`;
        const v = $("video", pg);
        v.dataset.poster = poster;
        v.addEventListener("play", () => pg.classList.add("playing"));
        v.addEventListener("pause", () => pg.classList.remove("playing"));
        v.addEventListener("ended", () => pg.classList.remove("playing"));
      } else {
        pg.classList.add("photo");
        if (/\.svg$/i.test(p.src)) pg.classList.add("svgimg");
        pg.innerHTML = `
          <img class="blur" data-src="${esc(p.src)}" alt="">
          <img class="media" data-src="${esc(p.src)}" alt="${esc(p.caption)}" decoding="async">${flag}${cap}`;
      }
      book.appendChild(pg);
    });

    const dots = $(".dots", el);
    for (let k = 0; k <= total; k++) dots.appendChild(h("i"));

    world.appendChild(el);
    return el;
  });

  /* ---------------- Procession carpet (SVG, world units) ---------------- */
  // A sawdust carpet loops through every chapter around the title "plaza",
  // like the route of a procession. It replaces the old dotted lines.
  (() => {
    const pts = D.nodes.map((n) => ({ x: n.x, y: n.y })), M = pts.length;
    let defs = "<defs>", full = "", tiles = "";
    for (let i = 0; i < M; i++) {
      const p0 = pts[(i - 1 + M) % M], p1 = pts[i], p2 = pts[(i + 1) % M], p3 = pts[(i + 2) % M];
      const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 };
      const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
      const seg = `C${c1.x.toFixed(0)} ${c1.y.toFixed(0)} ${c2.x.toFixed(0)} ${c2.y.toFixed(0)} ${p2.x} ${p2.y}`;
      full += (i === 0 ? `M${p1.x} ${p1.y} ` : "") + seg + " ";
      defs += `<linearGradient id="g${i}" gradientUnits="userSpaceOnUse" x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}"><stop offset="0" stop-color="${D.nodes[i].color}"/><stop offset="1" stop-color="${D.nodes[(i + 1) % M].color}"/></linearGradient>`;
      tiles += `<path class="c-tiles" stroke="url(#g${i})" d="M${p1.x} ${p1.y} ${seg}"/>`;
    }
    const layer = (cls) => `<path class="${cls}" d="${full}Z"/>`;
    svg.innerHTML = defs + "</defs>" + layer("c-edge") + layer("c-base") + layer("c-line") + layer("c-field") + tiles + layer("c-dots");
  })();

  /* ---------------- Steps ---------------- */
  // overview, main chapters, "Merci" (end), then appendix chapters (sources).
  const steps = [{ kind: "overview" }];
  const pushNode = (n, i) => { for (let p = 0; p <= n.pages.length; p++) steps.push({ kind: "node", n: i, p }); };
  D.nodes.forEach((n, i) => { if (!n.appendix) pushNode(n, i); });
  steps.push({ kind: "end" });
  const END = steps.length - 1;
  D.nodes.forEach((n, i) => { if (n.appendix) pushNode(n, i); });
  const coverStep = (i) => steps.findIndex((s) => s.kind === "node" && s.n === i);
  const stops = steps.map((s, k) => (s.kind !== "node" || s.p === 0 ? k : -1)).filter((k) => k >= 0);
  let cur = 0;
  let peek = false;           // temporary zoom-out with "O" (does not lose your place)
  const pageOf = D.nodes.map(() => 0);

  /* ---------------- Camera ---------------- */
  const cam = { x: 0, y: 0, s: 0.2 };
  let anim = null;
  const vw = () => window.innerWidth, vh = () => window.innerHeight;

  function apply() {
    world.style.transform = `translate(${vw() / 2 - cam.x * cam.s}px, ${vh() / 2 - cam.y * cam.s}px) scale(${cam.s})`;
  }
  // no HUD on screen: chapters and the title carpet use the whole screen
  function fitBox(cx, cy, w, hgt) { return { x: cx, y: cy, s: Math.min(vw() / w, vh() / hgt) }; }
  function nodeView(i) { const n = D.nodes[i]; return fitBox(n.x, n.y, NODE_W + 28, NODE_H + 28); }
  function titleView() { return fitBox(0, 0, TITLE_W + 16, TITLE_H + 16); }
  function overviewView() {
    const xs = D.nodes.map((n) => n.x), ys = D.nodes.map((n) => n.y);
    const minX = Math.min(...xs) - NODE_W / 2 - 150, maxX = Math.max(...xs) + NODE_W / 2 + 150;
    const minY = Math.min(...ys) - NODE_H / 2 - 260, maxY = Math.max(...ys) + NODE_H / 2 + 150;
    return fitBox((minX + maxX) / 2, (minY + maxY) / 2, maxX - minX, maxY - minY);
  }
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  function fly(to, opts = {}) {
    if (anim) cancelAnimationFrame(anim.raf);
    const from = { ...cam };
    const minS = Math.min(from.s, to.s);
    const screenDist = Math.hypot(to.x - from.x, to.y - from.y) * minS;
    const dip = Math.min(0.72, screenDist / (Math.max(vw(), vh()) * 1.7));
    const dur = opts.instant ? 0 : opts.dur || 1000 + 700 * (dip / 0.72);
    const t0 = performance.now();
    const ls0 = Math.log(from.s), ls1 = Math.log(to.s);
    return new Promise((res) => {
      const tick = (now) => {
        const t = dur ? Math.min(1, (now - t0) / dur) : 1;
        const e = ease(t);
        cam.x = from.x + (to.x - from.x) * e;
        cam.y = from.y + (to.y - from.y) * e;
        cam.s = Math.exp(ls0 + (ls1 - ls0) * e + Math.log(1 - dip * Math.sin(Math.PI * t)));
        apply();
        if (t < 1) anim.raf = requestAnimationFrame(tick); else { anim = null; res(); }
      };
      anim = { raf: requestAnimationFrame(tick) };
    });
  }

  /* ---------------- Media hydration ---------------- */
  const hydrated = new Set();
  function hydrate(i) {
    if (i < 0 || i >= N || hydrated.has(i)) return;
    hydrated.add(i);
    nodeEls[i].querySelectorAll("[data-src]").forEach((m) => {
      if (m.tagName === "VIDEO") { if (m.dataset.poster) m.poster = m.dataset.poster; m.preload = "metadata"; }
      m.src = m.dataset.src;
    });
  }

  /* ---------------- Pages (book flip) ---------------- */
  const flipToken = D.nodes.map(() => 0);
  function pagesOf(i) { return [...nodeEls[i].querySelectorAll(".page")]; }
  function setDots(i, p) {
    [...nodeEls[i].querySelectorAll(".dots i")].forEach((d, k) => { d.className = k === p ? "on" : k < p ? "seen" : ""; });
  }
  function stopVideos(except, keepPage) {
    document.querySelectorAll("video").forEach((v) => { if (v !== except && !v.paused) v.pause(); });
    ytUnload(keepPage || (except && except.closest(".page")));
    zoomStop(keepPage);
  }
  function enterPage(i, p) {
    const pg = pagesOf(i)[p];
    const v = pg && $("video", pg);
    stopVideos(v, pg);
    if (v) { try { v.currentTime = 0; } catch (_) {} v.play().catch(() => {}); }
    if (pg && pg.classList.contains("yt")) ytLoad(pg);
    if (pg && pg.classList.contains("zoompage")) zoomPlay(pg);
  }

  /* ---------------- Animated map (page type "zoom") ---------------- */
  // Five layers centred on Central America: A = the Americas (page frame), M = Mexico
  // and the Caribbean, B = Central America in detail (M and B are 160 % of the page so
  // their edges never show), then Honduras and El Salvador light up, then the flags,
  // then the two cities (Comayagua, Sonsonate).
  // One number drives everything: z, the zoom of the Americas map (1 -> s).
  // A is drawn at z, M at z / sm and B at z / s; each layer fades in when it is big
  // enough to cover the page and the layer behind it fades out.
  const ZOOM_WAIT = 900, ZOOM_DUR = 5200, ZOOM_TAIL = 2200;
  const clamp01 = (x) => Math.max(0, Math.min(1, x));
  const smooth = (t) => t * t * (3 - 2 * t);
  const zoomRaf = new Map();
  function zoomSet(pg, t) {
    // t: 0 = America, 1 = end of the zoom, 1 -> 1 + tail = the two countries and the flags
    const box = $(".zmap", pg);
    const S = +box.dataset.s, SM = +box.dataset.sm;
    const e = smooth(clamp01(t));
    const z = Math.exp(Math.log(S) * e);
    const sM = z / SM, sB = z / S;
    const inM = clamp01((sM - 0.65) / 0.3), inB = clamp01((sB - 0.65) / 0.3);
    const set = (k, scale, op, extra = "") => { const el = $(".z-" + k, pg); el.style.transform = `scale(${scale})${extra}`; el.style.opacity = op; };
    set("a", z, inM >= 1 ? 0 : 1);
    set("m", sM, inB >= 1 ? 0 : inM);
    set("b", sB, inB);
    const tail = (t - 1) * (ZOOM_DUR / ZOOM_TAIL);   // 0..1 after the zoom
    const cHN = smooth(clamp01(tail / 0.45)), cSV = smooth(clamp01((tail - 0.2) / 0.45));
    set("hn", sB, cHN, ` translate(${(1 - cHN) * 6}%, ${-(1 - cHN) * 4}%)`);
    set("sv", sB, cSV, ` translate(${-(1 - cSV) * 6}%, ${(1 - cSV) * 4}%)`);
    pg.querySelectorAll(".zflag").forEach((f, k) => f.classList.toggle("on", tail > 0.62 + k * 0.16));
    $(".zv", pg).classList.toggle("on", tail >= 1);   // then the two cities (short fade, see CSS)
    $(".zring", pg).classList.toggle("off", t > 0);
  }
  function zoomPlay(pg) {
    zoomStop();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return zoomSet(pg, 1 + ZOOM_TAIL / ZOOM_DUR);
    zoomSet(pg, 0);
    const t0 = performance.now() + ZOOM_WAIT, tEnd = 1 + ZOOM_TAIL / ZOOM_DUR;
    const tick = (now) => {
      const t = Math.min(tEnd, Math.max(0, (now - t0) / ZOOM_DUR));
      zoomSet(pg, t);
      if (t < tEnd) zoomRaf.set(pg, requestAnimationFrame(tick)); else zoomRaf.delete(pg);
    };
    zoomRaf.set(pg, requestAnimationFrame(tick));
  }
  function zoomStop(keepPage) {
    zoomRaf.forEach((id, pg) => { if (pg !== keepPage) { cancelAnimationFrame(id); zoomRaf.delete(pg); } });
  }

  /* ---------------- YouTube (embedded, never downloaded) ---------------- */
  // The player is created when its page opens and removed when it closes, so it
  // always starts at "start" and never plays in the background. A transparent
  // shield covers it: clicks and the keyboard stay with the presentation, and
  // K / Entrée pause or resume it through the player's postMessage API.
  const YT = "https://www.youtube-nocookie.com";
  const ytSend = (f, msg) => { try { f.contentWindow.postMessage(JSON.stringify(msg), YT); } catch (_) {} };
  function ytLoad(pg) {
    const box = $(".ytframe", pg);
    if (!box) return;
    box.classList.toggle("offline", !navigator.onLine);
    if (!navigator.onLine || $("iframe", box)) return;
    const q = new URLSearchParams({ autoplay: 1, start: box.dataset.start, end: box.dataset.end, controls: 0, rel: 0,
      modestbranding: 1, iv_load_policy: 3, playsinline: 1, enablejsapi: 1, origin: location.origin });
    const f = document.createElement("iframe");
    f.src = `${YT}/embed/${box.dataset.yt}?${q}`;
    f.title = box.dataset.title || "YouTube";
    f.allow = "autoplay; encrypted-media; picture-in-picture; compute-pressure";
    f.referrerPolicy = "strict-origin-when-cross-origin";
    f.dataset.state = "-1";
    f.dataset.want = "play"; // autoplay
    f.addEventListener("load", () => ytSend(f, { event: "listening", id: box.dataset.yt, channel: "widget" }));
    box.classList.remove("silent");
    box.appendChild(f);
    // no answer from the player after 10 s (blocked video, slow Wi-Fi): show a discreet hint
    setTimeout(() => { if (f.isConnected && !f.dataset.duration) box.classList.add("silent"); }, 10000);
  }
  function ytUnload(keepPage) {
    document.querySelectorAll(".ytframe iframe").forEach((f) => { if (!keepPage || !keepPage.contains(f)) f.remove(); });
  }
  function ytToggle(pg) {
    const f = $(".ytframe iframe", pg);
    if (!f) return ytLoad(pg);
    // known state from the player, otherwise our last command (autoplay = "play")
    const st = +f.dataset.state;
    const playing = st === 1 || st === 3 ? true : st === 2 || st === 0 ? false : f.dataset.want === "play";
    f.dataset.want = playing ? "pause" : "play";
    if (playing) return ytSend(f, { event: "command", func: "pauseVideo", args: [] });
    if (st === 0) ytSend(f, { event: "command", func: "seekTo", args: [+$(".ytframe", pg).dataset.start || 0, true] });
    ytSend(f, { event: "command", func: "playVideo", args: [] });
  }
  window.addEventListener("message", (e) => {
    if (e.origin !== YT) return;
    let m; try { m = typeof e.data === "string" ? JSON.parse(e.data) : e.data; } catch (_) { return; }
    const f = [...document.querySelectorAll(".ytframe iframe")].find((x) => x.contentWindow === e.source);
    if (!f || !m) return;
    const st = m.event === "onStateChange" ? m.info : m.info && m.info.playerState;
    if (typeof st === "number") f.dataset.state = st;
    if (m.info && typeof m.info.duration === "number" && m.info.duration) { f.dataset.duration = m.info.duration; f.parentNode.classList.remove("silent"); }
  });
  window.addEventListener("online", () => { const s = steps[cur]; if (s.kind === "node" && !peek) { const pg = pagesOf(s.n)[s.p]; if (pg && pg.classList.contains("yt")) ytLoad(pg); } });
  function showPage(i, from, to, animate) {
    const pages = pagesOf(i);
    const tok = ++flipToken[i];
    pages.forEach((pg) => pg.classList.remove("show", "top", "under", "flip-out", "flip-in"));
    pageOf[i] = to;
    setDots(i, to);
    nodeEls[i].classList.toggle("on-cover", to === 0);
    if (!animate || from === to) { pages[to].classList.add("show"); return; }
    const fwd = to > from;
    const moving = fwd ? pages[from] : pages[to];
    const staying = fwd ? pages[to] : pages[from];
    staying.classList.add("under");
    moving.classList.add("show", "top", fwd ? "flip-out" : "flip-in");
    const done = () => {
      if (tok !== flipToken[i]) return;
      pages.forEach((pg) => pg.classList.remove("show", "top", "under", "flip-out", "flip-in"));
      pages[to].classList.add("show");
    };
    moving.addEventListener("animationend", done, { once: true });
    setTimeout(done, 1000);
  }

  /* ---------------- Go to step ---------------- */
  const kmax = $("#help .kmax"); if (kmax) kmax.textContent = Math.min(N, 9);

  function stateOf(k) {
    const s = steps[k];
    if (!s) return null;
    if (s.kind === "node") {
      const n = D.nodes[s.n];
      return {
        title: `${s.n + 1}. ${n.title}`, speaker: n.speaker, script: n.script, links: n.links || [],
        page: s.p === 0 ? "Couverture du chapitre" : `Page ${s.p} / ${n.pages.length} : ${n.pages[s.p - 1].caption || ""}`,
        short: s.p === 0 ? `${s.n + 1}. ${n.title} (couverture)` : `${s.n + 1}. ${n.title} : ${n.pages[s.p - 1].caption}`,
        color: n.color
      };
    }
    if (s.kind === "overview") return { title: "Introduction", speaker: (D.intro || {}).speaker, script: (D.intro || {}).script, links: [], page: "", short: "Accueil", color: "#ffb347" };
    return { title: "Conclusion", speaker: close.speaker, script: close.script, links: [], page: "", short: "Merci", color: "#ffb347" };
  }

  function updateChrome() {
    const s = steps[cur];
    const st = stateOf(cur);
    root.style.setProperty("--accent", st.color);
    $("#progress-bar").style.width = (cur / (steps.length - 1)) * 100 + "%";
    document.body.classList.toggle("in-node", s.kind === "node" && !peek);
    document.body.classList.toggle("overview", s.kind !== "node" || peek);
    nodeEls.forEach((el, i) => el.classList.toggle("active", s.kind === "node" && s.n === i && !peek));
    $(".title-card .intro").classList.toggle("hidden", cur >= END);
    $(".title-card .outro").classList.toggle("hidden", cur < END);
    $("#brand-text").innerHTML = s.kind === "node" ? rich(`${D.author} · ${s.n + 1}. ${D.nodes[s.n].title}`) : rich(`${D.author} · ${D.title}`);
    // notes
    $("#notes-title").textContent = st.title;
    $("#notes-speaker").innerHTML = st.speaker ? `Parle : ${spkHTML(st.speaker)}` : "";
    $("#notes-body").textContent = fr(st.script || "(Pas de texte à dire ici.)");
    $("#notes-page").textContent = st.page;
    $("#notes-links").innerHTML = st.links.map((l) => `<a href="${esc(l.href)}" target="_blank" rel="noopener">▶ ${rich(l.text)}</a>`).join("");
    broadcast();
  }

  // the opening and the closing ("Merci") are read on the title carpet: full screen
  function viewFor(s) { return s.kind === "node" ? nodeView(s.n) : titleView(); }

  function go(target, opts = {}) {
    target = Math.max(0, Math.min(steps.length - 1, target));
    const a = steps[cur], b = steps[target];
    const wasPeek = peek;
    peek = false;
    freeMoved = false;
    cur = target;

    if (b.kind === "node") {
      hydrate(b.n); hydrate(b.n + 1);
      const sameNode = a.kind === "node" && a.n === b.n;
      if (sameNode && !wasPeek && Math.abs(a.p - b.p) === 1 && !opts.instant) {
        showPage(b.n, a.p, b.p, true);
        updateChrome();
        enterPage(b.n, b.p);
        if (anim == null && !camAt(nodeView(b.n))) fly(nodeView(b.n), { dur: 700 });
        return;
      }
      showPage(b.n, pageOf[b.n], b.p, false);
      updateChrome();
      stopVideos();
      fly(nodeView(b.n), opts).then(() => { if (cur === target) enterPage(b.n, b.p); });
    } else {
      updateChrome();
      stopVideos();
      fly(viewFor(b), opts);
    }
    // reset chapters we are not in back to their cover
    nodeEls.forEach((_, i) => { if (!(b.kind === "node" && b.n === i) && pageOf[i] !== 0) setTimeout(() => { if (!(steps[cur].kind === "node" && steps[cur].n === i)) showPage(i, pageOf[i], 0, false); }, 1200); });
  }
  function camAt(v) { return Math.abs(cam.x - v.x) < 2 && Math.abs(cam.y - v.y) < 2 && Math.abs(cam.s / v.s - 1) < 0.01; }

  function next() {
    if (peek || (freeMoved && steps[cur].kind === "node")) return refocus();
    go(cur + 1);
  }
  function prev() {
    if (peek || (freeMoved && steps[cur].kind === "node")) return refocus();
    go(cur - 1);
  }
  function nextNode() { const k = stops.find((x) => x > cur); go(k == null ? cur : k); }
  function prevNode() { const k = [...stops].reverse().find((x) => x < cur); go(k == null ? 0 : k); }
  function refocus() { peek = false; freeMoved = false; updateChrome(); fly(viewFor(steps[cur])); }
  function togglePeek() {
    peek = !peek; freeMoved = false; updateChrome();
    if (peek) { stopVideos(); fly(overviewView()); } else fly(viewFor(steps[cur]));
  }
  function toggleVideo() {
    const s = steps[cur];
    if (s.kind !== "node") return;
    const pg = pagesOf(s.n)[s.p];
    if (pg && pg.classList.contains("yt")) return ytToggle(pg);
    const v = $("video", pg);
    if (v) v.paused ? v.play().catch(() => {}) : v.pause();
  }

  /* ---------------- Input ---------------- */
  let freeMoved = false;
  window.addEventListener("keydown", (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key;
    if (!$("#help").hidden && (k === "Escape" || k === "?" || k === "Enter")) { e.preventDefault(); return toggleHelp(); }
    const map = {
      ArrowRight: next, " ": next, PageDown: next,
      ArrowLeft: prev, PageUp: prev, Backspace: prev,
      ArrowDown: nextNode, ArrowUp: prevNode,
      o: togglePeek, O: togglePeek, Escape: togglePeek,
      n: toggleNotes, N: toggleNotes,
      f: toggleFS, F: toggleFS,
      k: toggleVideo, K: toggleVideo, Enter: toggleVideo,
      "?": toggleHelp, h: toggleHelp,
      p: openPresenter, P: openPresenter,
      u: toggleUI, U: toggleUI,
      Home: () => go(0), End: () => go(END),
    };
    if (map[k]) { e.preventDefault(); if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); map[k](); return; }
    if (/^[1-9]$/.test(k) && +k <= N) { e.preventDefault(); go(coverStep(+k - 1)); }
  });

  // pointer: drag to pan, click to navigate, touch swipe to turn pages
  let down = null;
  viewport.addEventListener("pointerdown", (e) => {
    if (e.target.closest("video")) return;
    down = { x: e.clientX, y: e.clientY, cx: cam.x, cy: cam.y, moved: false, type: e.pointerType, t: performance.now() };
    viewport.setPointerCapture(e.pointerId);
  });
  viewport.addEventListener("pointermove", (e) => {
    if (!down) return;
    const dx = e.clientX - down.x, dy = e.clientY - down.y;
    if (!down.moved && Math.hypot(dx, dy) > 6) down.moved = true;
    if (!down.moved) return;
    const inNode = steps[cur].kind === "node" && !peek;
    if (down.type === "touch" && inNode) return; // swipe handled on release
    if (anim) { cancelAnimationFrame(anim.raf); anim = null; }
    viewport.classList.add("dragging");
    cam.x = down.cx - dx / cam.s; cam.y = down.cy - dy / cam.s; freeMoved = true; apply();
  });
  viewport.addEventListener("pointerup", (e) => {
    if (!down) return;
    viewport.classList.remove("dragging");
    const d = down; down = null;
    const dx = e.clientX - d.x;
    if (d.moved) {
      if (d.type === "touch" && steps[cur].kind === "node" && !peek && Math.abs(dx) > 40) dx < 0 ? go(cur + 1) : go(cur - 1);
      return;
    }
    onClick(e);
  });
  viewport.addEventListener("pointercancel", () => { down = null; viewport.classList.remove("dragging"); });
  // pointer capture sends the click to the viewport: links are opened in onClick
  viewport.addEventListener("click", (e) => { if (e.target.closest("a")) e.preventDefault(); });

  function onClick(e) {
    const el = document.elementFromPoint(e.clientX, e.clientY);
    if (!el || el.closest("video")) return;
    const s = steps[cur];
    const link = el.closest("a[href]");
    const nodeEl = el.closest(".node");
    if (link && nodeEl && s.kind === "node" && s.n === +nodeEl.dataset.i && !peek) { window.open(link.href, "_blank", "noopener"); return; }
    if (nodeEl) {
      const i = +nodeEl.dataset.i;
      if (s.kind === "node" && s.n === i && !peek && !freeMoved) {
        const r = $(".book", nodeEl).getBoundingClientRect();
        (e.clientX - r.left) < r.width * 0.25 ? go(cur - 1) : go(cur + 1);
      } else if (s.kind === "node" && s.n === i) { refocus(); }
      else go(coverStep(i));
      return;
    }
    if (el.closest(".title-card")) { if (s.kind === "node") go(0); else refocus(); }
  }

  viewport.addEventListener("wheel", (e) => {
    e.preventDefault();
    if (anim) { cancelAnimationFrame(anim.raf); anim = null; }
    const f = Math.exp(-e.deltaY * 0.0015);
    const ns = Math.min(3, Math.max(0.03, cam.s * f));
    // zoom around cursor
    const wx = cam.x + (e.clientX - vw() / 2) / cam.s, wy = cam.y + (e.clientY - vh() / 2) / cam.s;
    cam.s = ns;
    cam.x = wx - (e.clientX - vw() / 2) / ns; cam.y = wy - (e.clientY - vh() / 2) / ns;
    freeMoved = true; apply();
  }, { passive: false });

  /* ---------------- Presenter window (BroadcastChannel) ---------------- */
  const bc = "BroadcastChannel" in window ? new BroadcastChannel(D.channel || "presentation") : null;
  const spkMsg = (key) => { const s = spkOf(key); return s ? { label: s.label, color: s.color, flags: flagCodes(s.flag) } : null; };
  function broadcast() {
    if (!bc) return;
    const st = stateOf(cur), nx = stateOf(cur + 1);
    bc.postMessage({
      type: "state", cur, total: steps.length, title: st.title, body: fr(st.script || "(Pas de texte à dire ici.)"),
      page: st.page, now: st.short, next: nx ? nx.short : "Fin", color: st.color,
      speaker: spkMsg(st.speaker), nextSpeaker: nx ? spkMsg(nx.speaker) : null, links: st.links
    });
  }
  if (bc) bc.onmessage = (e) => {
    const m = e.data || {};
    if (m.type === "cmd") ({ next, prev, nextNode, prevNode, peek: togglePeek, video: toggleVideo, hello: () => {} })[m.cmd]?.();
    if (m.type === "cmd" || m.type === "hello") setTimeout(broadcast, 30);
  };
  function openPresenter() { window.open("presenter.html", "presenter", "width=760,height=860"); }

  /* ---------------- Tools ---------------- */
  function toggleNotes() { const n = $("#notes"); n.classList.toggle("open"); n.setAttribute("aria-hidden", !n.classList.contains("open")); }
  function toggleFS() { if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {}); else document.exitFullscreen?.(); }
  function toggleHelp() { const hp = $("#help"); hp.hidden = !hp.hidden; }
  function toggleUI() { document.body.classList.toggle("ui-pin"); }
  // the HUD stays hidden; it shows while the mouse is near the top edge
  const uiTimers = {};
  function uiZone(cls, on) {
    clearTimeout(uiTimers[cls]);
    if (on) document.body.classList.add(cls);
    else if (document.body.classList.contains(cls)) uiTimers[cls] = setTimeout(() => document.body.classList.remove(cls), 1200);
  }
  window.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") return;
    uiZone("ui-top", e.clientY < 70);
  });
  document.documentElement.addEventListener("pointerleave", () => uiZone("ui-top", false));
  document.querySelectorAll("[data-act]").forEach((b) => b.addEventListener("click", (e) => {
    e.stopPropagation();
    ({ overview: togglePeek, notes: toggleNotes, fullscreen: toggleFS, help: toggleHelp, presenter: openPresenter })[b.dataset.act]();
  }));

  window.addEventListener("resize", () => { if (!anim) { const v = peek ? overviewView() : viewFor(steps[cur]); cam.x = v.x; cam.y = v.y; cam.s = v.s; apply(); } });

  /* ---------------- Offline: service worker + warm up every chapter ---------------- */
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
  // load every chapter's media in the background, one after another, so that
  // everything is in the cache if the Wi-Fi drops during the class
  let warm = 1;
  const warmUp = () => { if (warm >= N) return; hydrate(warm++); setTimeout(warmUp, 1500); };
  window.addEventListener("load", () => setTimeout(warmUp, 4000));

  /* ---------------- Incense embers (title, closing and overview only) ---------------- */
  (() => {
    const cv = $("#embers");
    if (!cv || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = cv.getContext("2d");
    const COLORS = ["255,214,130", "255,236,190", "255,170,120", "214,180,255"];
    let w = 0, hh = 0, dpr = 1, last = 0, cleared = false;
    const P = [];
    const spawn = (p, anywhere) => {
      p.x = Math.random() * w; p.y = anywhere ? Math.random() * hh : hh + 20;
      p.r = 0.8 + Math.random() * 2.4; p.vy = 12 + Math.random() * 30; p.sw = 10 + Math.random() * 30;
      p.ph = Math.random() * 6.28; p.c = COLORS[(Math.random() * COLORS.length) | 0]; p.tw = 1 + Math.random() * 2;
      return p;
    };
    const resize = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1); w = innerWidth; hh = innerHeight;
      cv.width = w * dpr; cv.height = hh * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize(); window.addEventListener("resize", resize);
    for (let k = 0; k < 70; k++) P.push(spawn({}, true));
    const frame = (now) => {
      requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000 || 0); last = now;
      if (document.hidden || !document.body.classList.contains("overview")) {
        if (!cleared) { ctx.clearRect(0, 0, w, hh); cleared = true; }
        return;
      }
      cleared = false;
      ctx.clearRect(0, 0, w, hh);
      ctx.globalCompositeOperation = "lighter";
      for (const p of P) {
        p.y -= p.vy * dt; p.ph += dt;
        if (p.y < -20) spawn(p, false);
        const x = p.x + Math.sin(p.ph * 0.7) * p.sw;
        const a = (0.35 + 0.35 * Math.sin(p.ph * p.tw)) * Math.min(1, p.y / (hh * 0.25));
        ctx.fillStyle = `rgba(${p.c},${(a * 0.18).toFixed(3)})`;
        ctx.beginPath(); ctx.arc(x, p.y, p.r * 4, 0, 6.283); ctx.fill();
        ctx.fillStyle = `rgba(${p.c},${a.toFixed(3)})`;
        ctx.beginPath(); ctx.arc(x, p.y, p.r, 0, 6.283); ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
    };
    requestAnimationFrame(frame);
  })();

  /* ---------------- Start ---------------- */
  // opening: the whole procession, then a slow zoom into the title carpet (full screen)
  const ov = overviewView();
  cam.x = ov.x; cam.y = ov.y; cam.s = ov.s; apply();
  updateChrome();
  setTimeout(() => { if (cur === 0 && !peek && !freeMoved) fly(titleView(), { dur: 2600 }); }, 700);
  // warm up the first chapter
  hydrate(0);
})();
