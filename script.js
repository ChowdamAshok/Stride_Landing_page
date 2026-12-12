/* ============ DATA ============ */
const THEMES = [
  {
    k: "velocity",
    word: "VELOCITY",
    bg1: "#8c0a0a",
    bg2: "#150000",
    accent: "#ff1f2d",
    ink: "#fff",
    upper: "#f3f3f3",
    sole: "#f7f7f7",
    tag: "Built for the bold.",
    blurb:
      "A clean white knit wrapped in crimson ribbons of colour, from heel loop to outsole edge.",
    name: "SX-01 Crimson Velocity",
    price: 189,
    eye: "STRIDE X · SX-01 · WORLD 01",
  },
  {
    k: "inferno",
    word: "INFERNO",
    bg1: "#b4290a",
    bg2: "#120400",
    accent: "#ff7a1a",
    ink: "#fff",
    upper: "#23252a",
    sole: "#15171a",
    tag: "Forged in heat.",
    blurb:
      "Carbon-black mesh with molten orange flares that glow through every stride.",
    name: "SX-02 Magma Black",
    price: 195,
    eye: "STRIDE X · SX-02 · WORLD 02",
  },
  {
    k: "volt",
    word: "VOLT",
    bg1: "#233a00",
    bg2: "#050a00",
    accent: "#c6ff00",
    ink: "#fff",
    upper: "#1a1c1e",
    sole: "#1d1f22",
    tag: "Charged to run.",
    blurb:
      "Jet-black mesh with high-voltage lime ribbons and a radiant electric halo.",
    name: "SX-03 Volt Radiant",
    price: 199,
    eye: "STRIDE X · SX-03 · WORLD 03",
  },
  {
    k: "hyper",
    word: "HYPER",
    bg1: "#f6f8ef",
    bg2: "#dfe6cd",
    accent: "#9fd400",
    ink: "#0a0a0a",
    upper: "#f5f5f2",
    sole: "#ffffff",
    tag: "Lighter than light.",
    blurb:
      "Pearl-white knit with neon-lime sculpted soles. Pure, bright, weightless.",
    name: "SX-04 Hyper White",
    price: 209,
    eye: "STRIDE X · SX-04 · WORLD 04",
  },
  {
    k: "arctic",
    word: "ARCTIC",
    bg1: "#1b3df0",
    bg2: "#050d4a",
    accent: "#2f6bff",
    ink: "#fff",
    upper: "#f3f6ff",
    sole: "#fff",
    tag: "Cool under pressure.",
    blurb: "Ice-white upper with cobalt accents carved into a glacial midsole.",
    name: "SX-05 Arctic Blue",
    price: 205,
    eye: "STRIDE X · SX-05 · WORLD 05",
  },
];
/* Drop real/AI renders at shoes/<k>.png (transparent bg) — they replace the SVG automatically */
const SVG = `<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="m" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.4" fill="rgba(0,0,0,.22)"/></pattern></defs>
<ellipse cx="320" cy="270" rx="260" ry="16" fill="var(--accent)" opacity=".5"/>
<path id="up" d="M120 190C110 140 130 100 175 86L240 70C275 52 310 78 345 108C410 130 520 140 585 170L592 196C510 182 400 196 300 198L150 204Z" fill="var(--upper)"/><path d="M120 190C110 140 130 100 175 86L240 70C275 52 310 78 345 108C410 130 520 140 585 170L592 196C510 182 400 196 300 198L150 204Z" fill="url(#m)"/>
<path d="M150 204C250 150 330 170 430 135L470 142C380 190 300 200 150 204Z" fill="var(--accent)"/><path d="M175 86C190 60 215 56 240 70L250 96L190 112Z" fill="var(--accent)"/>
<g stroke="var(--accent)" stroke-width="7" stroke-linecap="round"><path d="M250 92L282 112"/><path d="M280 84L312 106"/><path d="M308 90L338 112"/></g>
<path d="M60 215C60 192 140 200 200 196C280 192 340 186 430 172C510 160 580 166 596 196C602 222 566 250 500 254L140 258C86 260 60 242 60 215Z" fill="var(--sole)"/>
<path d="M60 215C60 192 140 200 200 196C280 192 340 186 430 172C510 160 580 166 596 196L590 206C560 190 500 188 430 194C340 206 280 214 200 216C140 218 90 222 62 226Z" fill="var(--accent)" opacity=".9"/>
<ellipse cx="200" cy="240" rx="42" ry="13" fill="var(--bg2)" opacity=".9"/><ellipse cx="330" cy="234" rx="60" ry="12" fill="var(--bg2)" opacity=".9"/><ellipse cx="460" cy="226" rx="36" ry="11" fill="var(--bg2)" opacity=".9"/></svg>`;

/* ============ HELPERS ============ */
const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)];
const root = document.documentElement,
  body = document.body,
  hero = $("#hero"),
  tilt = $("#tilt");
const fine = matchMedia("(pointer:fine)").matches,
  mob = matchMedia("(max-width:800px)");
const imgs = {};
let cur = 0,
  busy = false,
  bag = 0,
  size = null;

function scramble(el, text) {
  const ch = "ABCDEFGHJKLMNPRSTUVWXYZ0123456789#%",
    t0 = performance.now();
  (function f(t) {
    const k = Math.min((t - t0) / 520, 1);
    el.textContent = [...text]
      .map((c, i) =>
        c === " " || i < text.length * k
          ? c
          : ch[(Math.random() * ch.length) | 0],
      )
      .join("");
    if (k < 1) requestAnimationFrame(f);
  })(t0);
}

/* ============ LOADER ============ */
(function loader() {
  const THEMES_N = THEMES.length + 1;
  let done = 0,
    shown = 0,
    fin = false;
  const t0 = performance.now();
  const tick = () => {
    done++;
  };
  THEMES.forEach((t) => {
    const i = new Image();
    i.onload = () => {
      imgs[t.k] = i;
      tick();
    };
    i.onerror = tick;
    i.src = "shoes/" + t.k + ".png";
  });
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(tick);
  const msgs = [
    "Lacing up",
    "Tuning the foam",
    "Charging the volt",
    "Ready to run",
  ];
  (function f(now) {
    const cap = Math.min((now - t0) / 2200, 1),
      target = Math.min(done / THEMES_N, cap);
    shown += (target - shown) * 0.08;
    if (target >= 1 && shown > 0.995) shown = 1;
    $("#ldBar").style.transform = `scaleX(${shown})`;
    $("#ldPath").style.strokeDashoffset = 1 - shown;
    $("#ldNum").textContent = Math.round(shown * 100) + "%";
    $("#ldTxt").textContent = msgs[Math.min((shown * 4) | 0, 3)];
    if (shown >= 1 && !fin) {
      fin = true;
      start();
      return;
    }
    requestAnimationFrame(f);
  })(t0);
  function start() {
    paint(0, true);
    window.appStart && appStart();
    setTimeout(() => {
      $("#loader").classList.add("done");
      body.classList.remove("loading");
      body.classList.add("ready");
    }, 350);
    setTimeout(() => $("#loader").remove(), 1700);
  }
})();

/* ============ BUILD UI ============ */
const sw = $("#sw"),
  dots = $("#dots"),
  worlds = $("#worlds");
THEMES.forEach((t, i) => {
  const b = document.createElement("button");
  b.style.background = t.accent;
  b.ariaLabel = t.k;
  b.onclick = (e) => go(i, e);
  sw.append(b);
  dots.append(document.createElement("i"));
  const w = document.createElement("button");
  w.innerHTML = `<i style="background:${t.accent}"></i>${t.k}`;
  w.onclick = (e) => {
    scrollTo({ top: 0 });
    setTimeout(() => go(i, null), 500);
  };
  worlds.append(w);
});
function paint(i, first) {
  const t = THEMES[i],
    s = root.style;
  s.setProperty("--bg1", t.bg1);
  s.setProperty("--bg2", t.bg2);
  s.setProperty("--accent", t.accent);
  s.setProperty("--ink", t.ink);
  s.setProperty("--upper", t.upper);
  s.setProperty("--sole", t.sole);
  $("#eyebrow").textContent = t.eye;
  $("#tag2").textContent = t.k;
  $("#blurb").textContent = t.blurb;
  $("#price").textContent = "$" + t.price;
  scramble($("#tag"), t.tag);
  scramble($("#name"), t.name);
  const g = $("#ghost");
  g.innerHTML = "";
  [...t.word].forEach((c, n) => {
    const e = document.createElement("span");
    e.textContent = c;
    e.style.animationDelay = (first ? 0.4 : 0) + n * 0.05 + "s";
    g.append(e);
  });
  $$("#sw button").forEach((b, n) => b.classList.toggle("on", n === i));
  $$("#dots i").forEach((d, n) => d.classList.toggle("on", n === i));
  if (imgs[t.k]) {
    tilt.innerHTML = "";
    tilt.append(imgs[t.k].cloneNode());
  } else tilt.innerHTML = SVG;
  acc = t.accent;
}

/* ============ THEME SWITCH ============ */
function go(i, ev, dir) {
  i = (i + THEMES.length) % THEMES.length;
  if (busy || i === cur) return;
  busy = true;
  dir = dir || (i > cur ? 1 : -1);
  const t = THEMES[i],
    w = $("#wipe"),
    r = $("#ring");
  const ox = ev && ev.clientX != null ? ev.clientX : innerWidth / 2,
    oy = ev && ev.clientY != null ? ev.clientY : innerHeight * 0.6;
  w.style.background = `radial-gradient(120% 90% at 50% 62%,${t.bg1},${t.bg2})`;
  w.style.visibility = "visible";
  Object.assign(r.style, {
    visibility: "visible",
    left: ox + "px",
    top: oy + "px",
    width: "40px",
    height: "40px",
  });
  r.animate(
    [
      { transform: "translate(-50%,-50%) scale(0)", opacity: 1 },
      { transform: "translate(-50%,-50%) scale(60)", opacity: 0 },
    ],
    { duration: 900, easing: "cubic-bezier(.2,.7,.2,1)" },
  );
  tilt.animate(
    [
      { transform: "none", opacity: 1 },
      {
        transform: `translateX(${-dir * 140}px) rotate(${-dir * 10}deg) scale(.85)`,
        opacity: 0,
      },
    ],
    { duration: 350, fill: "forwards", easing: "ease-in" },
  );
  burst(ox, oy, 110);
  const a = w.animate(
    [
      { clipPath: `circle(0% at ${ox}px ${oy}px)` },
      { clipPath: `circle(150% at ${ox}px ${oy}px)` },
    ],
    { duration: 800, easing: "cubic-bezier(.7,0,.2,1)" },
  );
  setTimeout(() => {
    cur = i;
    paint(i);
    tilt.animate(
      [
        {
          transform: `translateX(${dir * 180}px) rotate(${dir * 14}deg) scale(.85)`,
          opacity: 0,
        },
        { transform: "none", opacity: 1 },
      ],
      { duration: 800, fill: "forwards", easing: "cubic-bezier(.2,.9,.2,1.1)" },
    );
    if (navigator.vibrate) navigator.vibrate(15);
  }, 380);
  a.onfinish = () => {
    w.style.visibility = r.style.visibility = "hidden";
    busy = false;
  };
}
$("#next").onclick = (e) => go(cur + 1, e, 1);
$("#prev").onclick = (e) => go(cur - 1, e, -1);
addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") go(cur + 1, null, 1);
  if (e.key === "ArrowLeft") go(cur - 1, null, -1);
  if (e.key === "Escape") {
    body.classList.remove("open", "menu-open");
  }
});

/* swipe / drag (touch + mouse), horizontal intent only */
let sx = null,
  sy = null;
hero.addEventListener("pointerdown", (e) => {
  if (!e.target.closest("button")) [sx, sy] = [e.clientX, e.clientY];
});
addEventListener("pointerup", (e) => {
  if (sx === null) return;
  const dx = e.clientX - sx,
    dy = e.clientY - sy;
  sx = null;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.2)
    go(cur + (dx < 0 ? 1 : -1), e, dx < 0 ? 1 : -1);
});

/* ============ TILT / PARALLAX (pointer + gyroscope) ============ */
function tiltTo(x, y) {
  if (scrollY > innerHeight * 0.5 || busy) return;
  tilt.style.transform = `perspective(900px) rotateY(${x * 16}deg) rotateX(${-y * 10}deg)`;
  $("#ghost").style.translate =
    `calc(-50% + ${-x * 40}px) calc(-50% + ${-y * 24}px)`;
}
hero.addEventListener("pointermove", (e) => {
  tiltTo(e.clientX / innerWidth - 0.5, e.clientY / innerHeight - 0.5);
  const r = hero.getBoundingClientRect();
  mouse.x = e.clientX - r.left;
  mouse.y = e.clientY - r.top;
});
hero.addEventListener("pointerleave", () => {
  mouse.x = mouse.y = -999;
  tilt.style.transform = "";
});
addEventListener("deviceorientation", (e) => {
  if (e.gamma != null)
    tiltTo(
      Math.max(-1, Math.min(1, e.gamma / 40)) / 2,
      Math.max(-1, Math.min(1, (e.beta - 45) / 50)) / 2,
    );
});

/* ============ PARTICLES ============ */
const fx = $("#fx"),
  cx = fx.getContext("2d"),
  mouse = { x: -999, y: -999 };
let P = [],
  acc = THEMES[0].accent,
  W = 0,
  H = 0,
  dpr = 1;
function size_() {
  dpr = Math.min(devicePixelRatio || 1, 2);
  W = hero.clientWidth;
  H = hero.clientHeight;
  fx.width = W * dpr;
  fx.height = H * dpr;
  cx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
function amb() {
  return {
    x: Math.random() * W,
    y: Math.random() * H,
    vx: (Math.random() - 0.5) * 0.4,
    vy: -0.2 - Math.random() * 0.6,
    r: 1 + Math.random() * 2.4,
    a: 0.2 + Math.random() * 0.6,
    life: 1,
    amb: 1,
  };
}
function init() {
  size_();
  P = Array.from({ length: mob.matches ? 28 : 75 }, amb);
}
function burst(x, y, n) {
  const r = hero.getBoundingClientRect();
  x -= r.left;
  y -= r.top;
  for (let i = 0; i < n; i++) {
    const a = Math.random() * 6.28,
      s = 3 + Math.random() * 10;
    P.push({
      x,
      y,
      vx: Math.cos(a) * s,
      vy: Math.sin(a) * s,
      r: 1.5 + Math.random() * 3,
      a: 1,
      life: 1,
    });
  }
}
function drawFx() {
  if (scrollY > innerHeight || body.dataset.view !== "home") return;
  cx.clearRect(0, 0, W, H);
  cx.globalCompositeOperation = "lighter";
  cx.fillStyle = acc;
  for (let i = P.length - 1; i >= 0; i--) {
    const p = P[i];
    const dx = p.x - mouse.x,
      dy = p.y - mouse.y,
      d = Math.hypot(dx, dy);
    if (d < 130) {
      p.vx += (dx / d) * 0.6;
      p.vy += (dy / d) * 0.6;
    }
    p.x += p.vx;
    p.y += p.vy;
    p.vx *= 0.985;
    if (p.amb) {
      if (p.y < -10) p.y = H + 10;
      if (p.x < -10) p.x = W + 10;
      if (p.x > W + 10) p.x = -10;
      if (Math.abs(p.vy) > 1.2) p.vy *= 0.97;
      else if (p.vy > -0.2) p.vy -= 0.02;
    } else {
      p.vx *= 0.96;
      p.vy *= 0.96;
      p.life -= 0.018;
      if (p.life <= 0) {
        P.splice(i, 1);
        continue;
      }
    }
    cx.globalAlpha = p.a * p.life;
    cx.beginPath();
    cx.arc(p.x, p.y, p.r, 0, 6.28);
    cx.fill();
  }
}
addEventListener("resize", init);
init();

/* ============ CURSOR ============ */
const cu = $("#cur");
let cxp = 0,
  cyp = 0,
  tx = 0,
  ty = 0;
if (fine) {
  addEventListener("pointermove", (e) => {
    tx = e.clientX;
    ty = e.clientY;
    cu.style.opacity = 1;
  });
  document.addEventListener("pointerover", (e) => {
    const el = e.target.closest("button,a,.card,#hero"),
      big = !!el;
    cu.classList.toggle("big", big);
    cu.textContent = el && el.id === "hero" ? "DRAG" : "";
  });
}
/* magnetic buttons */
$$(".mag").forEach((b) => {
  b.addEventListener("pointermove", (e) => {
    const r = b.getBoundingClientRect();
    b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.3}px,${(e.clientY - r.top - r.height / 2) * 0.4}px)`;
  });
  b.addEventListener("pointerleave", () => {
    b.style.transform = "";
    b.style.transition =
      "transform .5s cubic-bezier(.2,1.5,.4,1),background .25s";
  });
  b.addEventListener(
    "pointerenter",
    () => (b.style.transition = "background .25s,color .25s,box-shadow .25s"),
  );
});
$$("[data-go]").forEach(
  (b) => (b.onclick = () => $(b.dataset.go).scrollIntoView()),
);

/* ============ MENU ============ */
$("#burger").onclick = () => body.classList.toggle("menu-open");
$$(".menu a").forEach(
  (a) => (a.onclick = () => body.classList.remove("menu-open")),
);

/* ============ TOAST ============ */
function toast(m) {
  const t = $("#toast");
  t.textContent = m;
  t.classList.add("show");
  clearTimeout(toast.h);
  toast.h = setTimeout(() => t.classList.remove("show"), 2400);
}

/* ============ SCROLL ============ */
const KFd = [
  [0, 0, 1, 0, 1],
  [27, -2, 0.72, -8, 1],
  [0, -26, 0.5, 0, 0],
  [-30, -4, 0.62, 8, 1],
  [0, -6, 0.9, 0, 1],
];
const KFm = [
  [0, 0, 1, 0, 1],
  [0, 24, 0.78, -6, 1],
  [0, -26, 0.5, 0, 0],
  [0, -14, 0.62, 6, 1],
  [0, -8, 0.85, 0, 1],
];
const sm = (t) => t * t * (3 - 2 * t),
  shoe = $("#shoe"),
  SECS = ["hero", "more", "feat", "tech", "end"];
let lastY = scrollY,
  vel = 0;
function onScroll() {
  $("#prog").style.transform =
    `scaleX(${scrollY / Math.max(1, root.scrollHeight - innerHeight)})`;
  if (body.dataset.view !== "home") return;
  const K = mob.matches ? KFm : KFd,
    T = SECS.map((id) => document.getElementById(id).offsetTop);
  let i = 0;
  while (i < 3 && scrollY >= T[i + 1]) i++;
  const f = sm(
      Math.min(1, Math.max(0, (scrollY - T[i]) / (T[i + 1] - T[i] || 1))),
    ),
    a = K[i],
    b = K[i + 1],
    L = (k) => a[k] + (b[k] - a[k]) * f;
  shoe.style.transform = `translate(-50%,-50%) translate(${L(0)}vw,${L(1)}vh) scale(${L(2)}) rotate(${L(3)}deg)`;
  shoe.style.opacity = body.classList.contains("ready") ? L(4) : 0;
  $("#ghost").style.opacity = Math.max(0, 1 - (scrollY / innerHeight) * 1.6);
  const dark =
    scrollY >= T[1] - innerHeight * 0.4 && scrollY < T[2] - innerHeight * 0.6;
  $("nav").style.color =
    dark && !body.classList.contains("menu-open") ? "#0a0a0a" : "";
}
addEventListener("scroll", onScroll, { passive: true });
addEventListener("resize", onScroll);

/* word reveal + counters + card glow/tilt */
const h = $("#mt");
h.innerHTML =
  h.textContent
    .trim()
    .split(" ")
    .map(
      (w, n) =>
        `<span class="w"><i style="transition-delay:${n * 0.12}s">${w}</i></span>`,
    )
    .join("") + "<em>.</em>";
const io = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      const n = e.target.querySelector("[data-n]");
      if (n && !n.done) {
        n.done = 1;
        const to = +n.dataset.n,
          t0 = performance.now();
        (function f(t) {
          const k = Math.min((t - t0) / 1500, 1);
          n.textContent = Math.round(to * (1 - (1 - k) ** 3));
          if (k < 1) requestAnimationFrame(f);
        })(t0);
      }
    }),
  { threshold: 0.3 },
);
$$("#more,.card").forEach((el, n) => {
  io.observe(el);
  if (el.classList.contains("card"))
    el.style.transitionDelay =
      (n - 1) * 0.15 + "s," + (n - 1) * 0.15 + "s,0s,0s";
});
$$(".card").forEach((c) => {
  c.addEventListener("pointermove", (e) => {
    const r = c.getBoundingClientRect(),
      x = (e.clientX - r.left) / r.width,
      y = (e.clientY - r.top) / r.height;
    c.style.setProperty("--gx", x * 100 + "%");
    c.style.setProperty("--gy", y * 100 + "%");
    c.style.transform = `rotateY(${(x - 0.5) * 12}deg) rotateX(${(0.5 - y) * 12}deg)`;
  });
  c.addEventListener("pointerleave", () => (c.style.transform = ""));
});

/* ============ MAIN LOOP (cursor, particles, velocity marquee) ============ */
const mq = $("#marq");
mq.textContent = "STRIDE X • BREAK YOUR LIMITS • ".repeat(10);
let mx = 0;
(function loop() {
  cxp += (tx - cxp) * 0.18;
  cyp += (ty - cyp) * 0.18;
  cu.style.transform = `translate(${cxp}px,${cyp}px)`;
  vel += (scrollY - lastY - vel) * 0.12;
  lastY = scrollY;
  mx -= 1.2 + Math.abs(vel) * 0.5;
  if (-mx > mq.scrollWidth / 2) mx = 0;
  mq.style.transform = `translateX(${mx}px) skewX(${Math.max(-20, Math.min(20, -vel * 0.5))}deg)`;
  drawFx();
  requestAnimationFrame(loop);
})();
