const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const el = (tag, props = {}, ...kids) => {
  const n = Object.assign(document.createElement(tag), props);
  n.append(...kids);
  return n;
};
const short = (n) => n >= 1e6
  ? `${(n / 1e6).toLocaleString("vi", { maximumFractionDigits: 2 })} triệu`
  : `${Math.round(n / 1e3)} nghìn`;

/* ---------- Trình xem phim và ảnh lớn ---------- */

const player = $("#player"), media = $("#media");
function show(node) {
  media.replaceChildren(node);
  player.showModal();
  updateLoops();
}
// Phim chia thành các phần 2 MB, tải đủ rồi ghép lại
// shortcut: phải tải hết mới phát được, đổi sang HLS nếu có phim dài hơn
const PARTS = { lammau: 7, maracas: 9, thanhphach: 7, vanhoa: 12 }, films = {};
async function loadFilm(name, onProgress) {
  let done = 0;
  const parts = await Promise.all(Array.from({ length: PARTS[name] }, async (_, n) => {
    const res = await fetch(`media/${name}-${n}.part`);
    if (!res.ok) throw new Error(`${res.url}: ${res.status}`);
    const part = await res.blob();
    onProgress(++done / PARTS[name]);
    return part;
  }));
  return URL.createObjectURL(new Blob(parts, { type: "video/mp4" }));
}
async function openFilm(name, start = 0) {
  const wait = el("p", { role: "status", textContent: "Đang tải phim" });
  show(wait);
  try {
    films[name] ??= await loadFilm(name, (p) => { wait.textContent = `Đang tải phim ${Math.round(p * 100)}%`; });
  } catch {
    wait.textContent = "Chưa tải được phim. Đóng lại rồi bấm xem lần nữa nhé.";
    return;
  }
  if (!wait.isConnected) return; // đã đóng trong lúc tải
  const v = el("video", { src: films[name], controls: true, autoplay: true, playsInline: true });
  v.onloadedmetadata = () => { v.currentTime = start; };
  media.replaceChildren(v);
}
player.onclose = () => { if (!player.open) media.replaceChildren(); updateLoops(); };
$("#close").onclick = () => player.close();
$$("[data-film]").forEach((b) => { b.onclick = () => openFilm(b.dataset.film); });

/* ---------- Nội dung từ content.js ---------- */

CUTS.forEach((start, n) => {
  const b = el("button", { type: "button", ariaLabel: `Cú máy ở giây ${Math.round(start)}`, tabIndex: n ? -1 : 0 });
  b.style.flexGrow = (CUTS[n + 1] ?? FILM_LENGTH) - start;
  b.onclick = () => openFilm("vanhoa", start);
  $("#cuts").append(b);
});
$("#cuts").addEventListener("keydown", (e) => { // một điểm dừng Tab cho cả dải, mũi tên để đi tiếp
  const next = { ArrowRight: "nextElementSibling", ArrowLeft: "previousElementSibling" }[e.key];
  if (!next || !document.activeElement[next]) return;
  e.preventDefault();
  document.activeElement[next].focus();
});

$("#series").append(...SERIES.map(([file, name, count, views, top, topViews, id]) => {
  const bar = el("i", { className: "bar" });
  bar.style.setProperty("--v", views / SERIES[0][3]);
  return el("li", {}, el("a", { href: `https://www.tiktok.com/@_tiendat.music/video/${id}`, target: "_blank", rel: "noopener" },
    el("img", { src: `media/work/${file}.jpg`, width: 378, height: 504, alt: "", loading: "lazy" }),
    el("b", { textContent: name }), bar,
    el("strong", { textContent: short(views) }), ` lượt xem, ${count} tập`,
    el("small", { textContent: `Cao nhất: ${top}, ${short(topViews)}` })));
}));
$("#more").append(...MORE_SERIES.map(([name, count, views]) =>
  el("li", {}, el("b", { textContent: name }), el("span", { textContent: `${count} tập` }), el("span", { textContent: `${short(views)} lượt xem` }))));

for (const [id, rows] of Object.entries(GALLERIES)) {
  $(`#${id}`).append(...rows.map((row) => el("div", { className: "row" }, ...row.map(([file, width, height, alt]) => {
    const src = `media/${file}.jpg`;
    const b = el("button", { type: "button" }, el("img", { src, width, height, alt, loading: "lazy" }));
    b.style.setProperty("--r", width / height);
    b.onclick = () => show(el("img", { src, alt }));
    return b;
  }))));
}

/* ---------- Khung Photoshop ---------- */

// Biểu tượng công cụ, vẽ trên lưới 16
const TOOLS = ["M8 1v14M1 8h14M8 1 6 3M8 1l2 2M8 15l-2-2M8 15l2-2M1 8l2-2M1 8l2 2M15 8l-2-2M15 8l-2 2", "M2 2h12v12H2z", "M3 10C0 3 14 0 14 6S5 11 5 14",
  "M4 1v11h11M1 4h11v11", "M13 2 6 9M6 9c-3 0-2 4-5 5 4 1 7-1 5-5", "M3 13 12 4l-2-2-8 8v3z", "M2 14 9 3l5 5-9 6z", "M3 3h10M8 3v10M6 13h4", "M4 14V2l9 8H8z", "M7 12A5 5 0 1 1 7 2a5 5 0 0 1 0 10M11 11l4 4"];
const FOLDER = `<svg viewBox="0 0 16 16"><path d="M1 13V3h5l1.5 2H15v8z"/></svg>`, LOCK = `<svg viewBox="0 0 16 16"><path d="M3 7h10v7H3zM5 7V5a3 3 0 0 1 6 0v2"/></svg>`;
const spaces = $$(".ps").map((ps) => {
  const { title, ratio, layers } = WORKSPACES[ps.dataset.work], src = `media/work/${ps.dataset.work}.jpg`;
  ps.ariaHidden = "true"; // chỉ để nhìn: thiết kế thật có trong hàng ảnh bên dưới
  ps.style.setProperty("--ratio", ratio);
  const box = el("i", { className: "box" });
  const rows = layers.map(([kind, name, x, y, w, h]) => {
    const type = kind.at(-1);
    const thumb = el("i", { className: `thumb ${type}`, innerHTML: { T: "T", A: "◐", G: FOLDER }[type] ?? "" });
    if (type === "P" || type === "B") {
      thumb.style.backgroundImage = `url(${src})`;
      thumb.style.backgroundSize = `${1e4 / w}% auto`;
      thumb.style.backgroundPosition = `${w < 100 ? x / (100 - w) * 100 : 0}% ${h < 100 ? y / (100 - h) * 100 : 0}%`;
    }
    return el("li", { className: kind[1] ? "child" : "" }, el("i", { className: "eye" }), thumb, el("span", { textContent: name }), ...(type === "B" ? [el("i", { className: "lock", innerHTML: LOCK })] : []));
  });
  const tools = el("div", { className: "tools" });
  tools.innerHTML = TOOLS.map((d) => `<svg viewBox="0 0 16 16"><path d="${d}"/></svg>`).join("");
  const props = ["X", "Y", "W", "H"].map((k) => el("span", {}, `${k} `, el("b")));
  ps.append(
    el("div", { className: "menu" }, el("b", { textContent: "Ps" }), ...["File", "Edit", "Image", "Layer", "Type", "Select", "Filter", "View", "Window"].map((t) => el("span", { textContent: t }))),
    el("div", { className: "file" }, el("span", { textContent: `${title} @ 66,7% (RGB/8)` })),
    tools,
    el("div", { className: "canvas" }, el("div", { className: "art" }, el("img", { src, alt: "", loading: "lazy" }), box)),
    el("div", { className: "panels" },
      el("p", { textContent: "Properties" }), el("div", { className: "props" }, ...props),
      el("p", { textContent: "Layers" }), el("div", { className: "blend" }, el("b", { textContent: "Normal" }), "Opacity ", el("b", { textContent: "100%" })), el("ul", {}, ...rows)));
  let now = -1;
  return { ps, pick(p) { // p: 0 khi khung vừa vào màn hình, 1 khi sắp ra. Chọn từ layer dưới cùng lên
    const n = layers.length - 1 - Math.min(layers.length - 1, Math.floor(p * layers.length));
    if (n === now) return;
    now = n;
    const [, , ...b] = layers[n];
    ["left", "top", "width", "height"].forEach((k, i) => { box.style[k] = `${b[i]}%`; props[i].lastChild.textContent = `${b[i].toLocaleString("vi")}%`; });
    rows.forEach((r, i) => r.classList.toggle("on", i === n));
  } };
});

/* ---------- Chuyển động theo cuộn ---------- */

let moving = !matchMedia("(prefers-reduced-motion: reduce)").matches;
const root = document.documentElement, toned = $$("[data-tone]");
let queued = false;
function onScroll() {
  queued = false;
  const vh = innerHeight;
  let tone = toned[0];
  for (const s of toned) if (s.getBoundingClientRect().top < vh * .55) tone = s;
  root.style.setProperty("--tone", tone.dataset.tone);
  if (!moving) return;
  root.style.setProperty("--p", scrollY / Math.max(1, root.scrollHeight - vh));
  for (const { ps, pick } of spaces) {
    const r = ps.getBoundingClientRect();
    if (r.bottom > 0 && r.top < vh) pick(Math.min(1, Math.max(0, (vh * .75 - r.top) / (vh * .75))));
  }
}
const queue = () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } };
addEventListener("scroll", queue, { passive: true });
addEventListener("resize", queue);
spaces.forEach((s) => s.pick(0));

// Tên phần viết ra một lần khi tới nơi
const write = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add("in"); write.unobserve(e.target); }
}, { rootMargin: "0px 0px -12% 0px" });
$$("h2").forEach((h) => h.replaceChildren(el("span", {}, h.textContent))); // che phần chữ bên trong, để h2 vẫn được tính là đang thấy
$$("h2, #series").forEach((n) => write.observe(n));

/* ---------- Video nền: chỉ chạy khi đang thấy ---------- */

const loops = $$(".loop"), seen = new Set();
function updateLoops() {
  for (const v of loops) {
    if (moving && seen.has(v) && !player.open) v.play().catch(() => {}); // trình duyệt chặn tự phát: giữ khung đầu
    else v.pause();
  }
}
const watcher = new IntersectionObserver((entries) => {
  for (const e of entries) seen[e.isIntersecting ? "add" : "delete"](e.target);
  updateLoops();
});
loops.forEach((v) => watcher.observe(v));

function setMotion(on) {
  moving = on;
  document.body.classList.toggle("still", !on);
  $("#motion").textContent = on ? "Dừng hình" : "Chạy hình";
  updateLoops();
  queue();
}
$("#motion").onclick = () => setMotion(!moving);
setMotion(moving);
