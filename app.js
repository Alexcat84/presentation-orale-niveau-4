(() => {
  "use strict";
  const D = window.PRESENTATION;
  const NODE_W = 1600, NODE_H = 1000;
  const $ = (s, el = document) => el.querySelector(s);
  const h = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  // French typography: no line break before ! ? : ;
  const fr = (s) => String(s ?? "").replace(/ ([!?:;»])/g, " $1").replace(/« /g, "« ");
  // Flag emoji are not drawn on Windows: replace 🇭🇳 / 🇸🇻 with local SVG flags.
  const FLAGS = { hn: "media/flags/hn.svg", sv: "media/flags/sv.svg" };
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
    const GAPX = 170, ABOVE = 330, TITLE_W = 2600, TITLE_H = 1400;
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
  const title = h("div", "title-card");
  const route = D.route || [];
  const close = D.closing || {};
  title.innerHTML = `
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

    const photos = n.pages.filter((p) => p.type === "image" && isReady(p.src)).map((p) => p.src);
    const posters = n.pages.filter((p) => p.type === "video" && isReady(p.src) && isReady(p.poster)).map((p) => p.poster);
    // covers prefer real photos; drawn SVGs (maps, illustrations) only fill the back of the stack
    const real = [...photos.filter((s) => !/\.svg$/i.test(s)), ...posters].slice(0, 3);
    const thumbs = [...photos.filter((s) => /\.svg$/i.test(s)).slice(0, 3 - real.length), ...real];
    // fewer than 3 images: fill the back of the stack with carpet-pattern polas (no repeated photo)
    const polas = [0, 1, 2].map((k) => {
      const t = thumbs[k - (3 - thumbs.length)];
      return t ? `<div class="pola"><img src="${esc(t)}" alt="" loading="lazy" decoding="async"></div>`
               : `<div class="pola ph"><span>${n.emoji}</span></div>`;
    }).join("");

    el.innerHTML = `
      <div class="halo"></div>
      <div class="label">${n.emoji} ${rich(n.title)}</div>
      <div class="num">${i + 1}</div>
      <div class="stack"></div>
      <div class="book"></div>
      <div class="dots"></div>`;
    const book = $(".book", el);

    // page 0 = cover
    const cover = h("div", "page cover show");
    cover.innerHTML = `
      <div class="txt">
        <div class="kicker">${rich(n.kicker)}</div>
        <div class="emoji">${n.emoji}${n.mark ? `<span class="mark">${rich(n.mark)}</span>` : ""}</div>
        <h2>${rich(n.title)}</h2>
        ${n.subtitle ? `<div class="sub">${rich(n.subtitle)}</div>` : ""}
        ${n.points ? `<ul class="points">${n.points.map((t) => `<li>${rich(t)}</li>`).join("")}</ul>` : ""}
        ${n.chips ? `<div class="chips">${n.chips.map((c) => `<span class="chip">${rich(c)}</span>`).join("")}</div>` : ""}
      </div>
      <div class="polas">${polas}</div>
      <div class="go">Tourner la page →</div>`;
    book.appendChild(cover);

    const total = n.pages.length;
    n.pages.forEach((p, k) => {
      const pg = h("div", "page");
      const count = `<span class="count">${k + 1} / ${total}</span>`;
      const cap = `<div class="cap"><span class="txt">${rich(p.caption)}</span>${count}</div>`;
      if (p.type === "text") {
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
      } else if (!isReady(p.src)) {
        pg.classList.add("ph");
        pg.innerHTML = placeholderHTML(p) + cap;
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
          <img class="media" data-src="${esc(p.src)}" alt="${esc(p.caption)}" decoding="async">${cap}`;
      }
      book.appendChild(pg);
    });

    const dots = $(".dots", el);
    for (let k = 0; k <= total; k++) dots.appendChild(h("i"));

    world.appendChild(el);
    return el;
  });

  /* ---------------- Connections (SVG, world units) ---------------- */
  (() => {
    const pts = [{ x: 0, y: 0 }, ...D.nodes.map((n) => ({ x: n.x, y: n.y }))];
    let defs = "<defs>";
    let paths = "";
    D.nodes.forEach((n) => { paths += `<path class="spoke" d="M0 0 L${n.x} ${n.y}"/>`; });
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
      const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 };
      const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
      const from = i === 0 ? "#ffd166" : D.nodes[i - 1].color, to = D.nodes[i].color;
      defs += `<linearGradient id="g${i}" gradientUnits="userSpaceOnUse" x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient>`;
      paths += `<path class="trail" data-seg="${i}" stroke="url(#g${i})" d="M${p1.x} ${p1.y} C${c1.x} ${c1.y} ${c2.x} ${c2.y} ${p2.x} ${p2.y}"/>`;
    }
    svg.innerHTML = defs + "</defs>" + paths;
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
  const TOP = 40, BOTTOM = 78;

  function apply() {
    world.style.transform = `translate(${vw() / 2 - cam.x * cam.s}px, ${vh() / 2 - cam.y * cam.s}px) scale(${cam.s})`;
  }
  function fitBox(cx, cy, w, hgt) {
    const aw = vw() - 32, ah = vh() - TOP - BOTTOM;
    const s = Math.min(aw / w, ah / hgt);
    const screenCy = TOP + ah / 2;
    return { x: cx, y: cy + (vh() / 2 - screenCy) / s, s };
  }
  function nodeView(i) { const n = D.nodes[i]; return fitBox(n.x, n.y + 30, NODE_W + 80, NODE_H + 160); }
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
  function stopVideos(except) {
    document.querySelectorAll("video").forEach((v) => { if (v !== except && !v.paused) v.pause(); });
  }
  function enterPage(i, p) {
    const pg = pagesOf(i)[p];
    const v = pg && $("video", pg);
    stopVideos(v);
    if (v) { try { v.currentTime = 0; } catch (_) {} v.play().catch(() => {}); }
  }
  function showPage(i, from, to, animate) {
    const pages = pagesOf(i);
    const tok = ++flipToken[i];
    pages.forEach((pg) => pg.classList.remove("show", "top", "under", "flip-out", "flip-in"));
    pageOf[i] = to;
    setDots(i, to);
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
  const dock = $("#dock");
  function buildDock() {
    stops.forEach((k) => {
      const s = steps[k];
      let b;
      if (s.kind === "overview") { b = h("button", "", "◎<span class='t'>Accueil</span>"); b.style.setProperty("--c", "#ffd166"); }
      else if (s.kind === "end") { b = h("button", "", "✨<span class='t'>Merci</span>"); b.style.setProperty("--c", "#ffd166"); }
      else {
        const n = D.nodes[s.n];
        b = h("button", "", `${n.emoji}<span class="t">${rich(n.title)}</span>`);
        b.style.setProperty("--c", n.color);
        b.title = `${s.n + 1}. ${n.title}`;
      }
      b.dataset.step = k;
      b.onclick = () => go(k);
      dock.appendChild(b);
    });
  }
  buildDock();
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
    const btns = [...dock.children];
    let on = btns[0];
    btns.forEach((b) => { b.classList.remove("on"); if (+b.dataset.step <= cur) on = b; });
    on.classList.add("on");
    document.body.classList.toggle("in-node", s.kind === "node" && !peek);
    document.body.classList.toggle("overview", s.kind !== "node" || peek);
    nodeEls.forEach((el, i) => el.classList.toggle("active", s.kind === "node" && s.n === i && !peek));
    $(".title-card .intro").classList.toggle("hidden", cur >= END);
    $(".title-card .outro").classList.toggle("hidden", cur < END);
    svg.querySelectorAll(".trail").forEach((p) => p.classList.toggle("flow", s.kind === "node" && +p.dataset.seg === s.n));
    $("#brand-text").innerHTML = s.kind === "node" ? rich(`${D.author} · ${s.n + 1}. ${D.nodes[s.n].title}`) : rich(`${D.author} · ${D.title}`);
    // notes
    $("#notes-title").textContent = st.title;
    $("#notes-speaker").innerHTML = st.speaker ? `Parle : ${spkHTML(st.speaker)}` : "";
    $("#notes-body").textContent = fr(st.script || "(Pas de texte à dire ici.)");
    $("#notes-page").textContent = st.page;
    $("#notes-links").innerHTML = st.links.map((l) => `<a href="${esc(l.href)}" target="_blank" rel="noopener">▶ ${rich(l.text)}</a>`).join("");
    broadcast();
  }

  // the closing ("Merci") is read on the title card: zoom on it
  function endView() { return fitBox(0, 0, 2900, 1650); }
  function viewFor(s) { return s.kind === "node" ? nodeView(s.n) : s.kind === "end" ? endView() : overviewView(); }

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
    if (steps[cur].kind !== "node") return refocus();
    peek = !peek; freeMoved = false; updateChrome();
    if (peek) { stopVideos(); fly(overviewView()); } else fly(viewFor(steps[cur]));
  }
  function toggleVideo() {
    const s = steps[cur];
    if (s.kind !== "node") return;
    const v = $("video", pagesOf(s.n)[s.p]);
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

  /* ---------------- Start ---------------- */
  const ov = overviewView();
  cam.x = ov.x; cam.y = ov.y; cam.s = ov.s * 0.55; apply();
  updateChrome();
  requestAnimationFrame(() => fly(ov, { dur: 1800 }));
  // warm up the first chapter
  hydrate(0);
})();
