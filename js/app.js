import {
  PAPERS, LID_PAPERS, STICKERS, FILLERS, RIBBONS, STEPS, STEP_KEYS, MAX_CANDIES,
  LIMITS, DEFAULT_DESIGN, makeCandy, paperOf, stickerOf, fillerOf, ribbonOf,
  stepIndex, cleanWish, cleanName, normalizeDesign,
} from "./data.js?v=20261212e";
import { stickerDataURL } from "./stickers.js?v=20261212e";
import { Sound } from "./audio.js?v=20261212e";
import { WishScene } from "./scene.js?v=20261212e";

const $ = (sel, root = document) => root.querySelector(sel);
const app = $("#app");
const stage = $("#stage");
const hintEl = $("#hint");
const actionsEl = $("#actions");
const stepsEl = $("#steps");
const sound = new Sound();

const STEP_NAMES = Object.fromEntries(STEPS.map((s) => [s.key, s.name]));
const paperById = (key) => (key && key.startsWith("own-") ? state.ownPapers.find((p) => p.key === key) : null) || paperOf(key);
const paperImage = (key) => {
  const own = key && key.startsWith("own-") ? state.ownPapers.find((p) => p.key === key) : null;
  return own ? own.data : `assets/papers/${paperById(key).key}.webp`;
};
const paperName = (key) => paperById(key).name;

function ownKey(data) {
  let h = 0x811c9dc5;
  for (let i = 0; i < data.length; i++) h = Math.imul(h ^ data.charCodeAt(i), 0x1000193);
  return `own-${(h >>> 0).toString(16).padStart(8, "0")}`;
}

const state = {
  candies: [makeCandy(0)],
  active: 0,
  design: { ...DEFAULT_DESIGN },
  mode: "craft",
  progress: 0,
  completing: false,
  viewer: false,
  link: null,
  fullLink: null,
  linkShort: false,
  makingLink: false,
  linkStamp: null,
  photoOmitted: false,
  papersSwapped: false,
  ownPapers: [],
  readIndex: -1,
  draftWish: "",
};

const activeCandy = () => state.candies[Math.min(state.active, state.candies.length - 1)];
const currentStepIndex = () => {
  const c = activeCandy();
  return c.step === "done" ? STEPS.length : stepIndex(c.step);
};
const isHand = (key) => Boolean(STEPS.find((s) => s.key === key)?.hand);

/* ---------- toast ---------- */
let toastTimer = 0;
function toast(message) {
  const el = $("#toast");
  el.textContent = message;
  el.dataset.on = "1";
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    delete el.dataset.on;
  }, 2200);
}

/* ---------- scene ---------- */
const scene = new WishScene(stage, {
  sound,  onReady: async () => {
    app.dataset.ready = "1";
    try {
      await document.fonts.load('64px "Ma Shan Zheng"');
      await document.fonts.ready;
    } catch {}
    scene.setDesign(state.design, { rebuild: true });
    scene.setWish(activeCandy().wish || "");
    syncScene();
  },
  onFail: (err) => {
    const box = document.createElement("div");
    box.className = "wc-fail";
    const copy = document.createElement("p");
    copy.textContent = "3D 场景没能启动。换一个浏览器（Safari 或 Chrome）再打开试试，或者点下面重试。";
    box.appendChild(copy);
    if (err && err.message) {
      const detail = document.createElement("p");
      detail.className = "wc-fail-detail";
      detail.textContent = String(err.message).slice(0, 120);
      box.appendChild(detail);
    }
    const retry = document.createElement("button");
    retry.type = "button";
    retry.textContent = "重试";
    retry.addEventListener("click", () => location.reload());
    box.appendChild(retry);
    stage.innerHTML = "";
    stage.appendChild(box);
  },
  onCandyPick: (index) => {
    if (state.mode === "box") openRead(index);
  },
  onLidPick: () => {
    if (state.mode === "lid") openBox();
  },
  onPointer: (ev) => handlePointer(ev),
});

/* ---------- URL state ---------- */
/* Browsers and chat apps give up on huge URLs: GitHub Pages answers 414 past
   ~8000 characters, and is.gd refuses anything from 5000 characters up. Every
   share link has to stay under this, photo and custom papers included. */
const SHARE_URL_MAX = 4800;
const PHOTO_TIERS = [
  [240, 0.5],
  [220, 0.48],
  [200, 0.46],
  [180, 0.44],
  [160, 0.4],
  [145, 0.36],
  [130, 0.33],
  [115, 0.3],
  [100, 0.28],
];
const PAPER_TIERS = [
  [300, 0.66],
  [220, 0.56],
  [170, 0.46],
  [130, 0.38],
];

function bytesToBase64Url(bytes) {
  let bin = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
  }
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function base64UrlToBytes(text) {
  const pad = text.replace(/-/g, "+").replace(/_/g, "/");
  const bin = atob(pad + "=".repeat((4 - (pad.length % 4)) % 4));
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}
function encodeBase64Url(text) {
  return bytesToBase64Url(new TextEncoder().encode(text));
}
function decodeBase64Url(text) {
  return new TextDecoder().decode(base64UrlToBytes(text));
}

/* Links are gzip-compressed before base64, which keeps them a lot shorter.
   Native CompressionStream is used when the browser has it; fflate covers
   older WebKit and in-app browsers, which would otherwise fail to open a
   shared box at all. Old links (plain base64 JSON) still open. */
let fflatePromise = null;
function loadFflate() {
  if (!fflatePromise) fflatePromise = import("../assets/vendor/fflate.js?v=20261212e");
  return fflatePromise;
}

async function encodePayload(data) {
  const json = JSON.stringify(data);
  if (typeof CompressionStream === "function") {
    try {
      const stream = new Blob([json]).stream().pipeThrough(new CompressionStream("gzip"));
      const buf = await new Response(stream).arrayBuffer();
      return "z" + bytesToBase64Url(new Uint8Array(buf));
    } catch (err) {
      console.warn(err);
    }
  }
  try {
    const { gzipSync } = await loadFflate();
    return "z" + bytesToBase64Url(gzipSync(new TextEncoder().encode(json)));
  } catch (err) {
    console.warn(err);
  }
  return "j" + encodeBase64Url(json);
}

async function decodePayload(text) {
  if (text[0] === "z") {
    const bytes = base64UrlToBytes(text.slice(1));
    if (typeof DecompressionStream === "function") {
      try {
        const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
        const buf = await new Response(stream).arrayBuffer();
        return JSON.parse(new TextDecoder().decode(buf));
      } catch (err) {
        console.warn(err);
      }
    }
    const { gunzipSync } = await loadFflate();
    return JSON.parse(new TextDecoder().decode(gunzipSync(bytes)));
  }
  if (text[0] === "j") return JSON.parse(decodeBase64Url(text.slice(1)));
  return JSON.parse(decodeBase64Url(text));
}

/* The lid photo is small on screen, so share a lighter copy instead of the
   full-size one. WebP keeps it crisp at a fraction of the bytes. */
function shrinkPhotoDataUrl(dataUrl, max, quality) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      try {
        const scale = Math.min(1, max / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const c = document.createElement("canvas");
        c.width = w;
        c.height = h;
        c.getContext("2d").drawImage(img, 0, 0, w, h);
        let out = c.toDataURL("image/webp", quality);
        if (!out.startsWith("data:image/webp")) out = c.toDataURL("image/jpeg", quality);
        resolve(out.length < dataUrl.length ? out : dataUrl);
      } catch {
        resolve(dataUrl);
      }
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}

/* The lid crops the photo to a square, so share only the square that is
   actually visible. That buys extra pixels at the same link size. */
function squarePhotoDataUrl(dataUrl, size, quality) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      try {
        const side = Math.min(img.width, img.height);
        const target = Math.max(1, Math.min(size, side));
        const c = document.createElement("canvas");
        c.width = target;
        c.height = target;
        c.getContext("2d").drawImage(
          img,
          (img.width - side) / 2,
          (img.height - side) / 2,
          side,
          side,
          0,
          0,
          target,
          target,
        );
        let out = c.toDataURL("image/webp", quality);
        if (!out.startsWith("data:image/webp")) out = c.toDataURL("image/jpeg", quality);
        resolve(out);
      } catch {
        resolve("");
      }
    };
    img.onerror = () => resolve("");
    img.src = dataUrl;
  });
}

async function shrinkPapers(max, quality) {
  const remap = {};
  const papers = [];
  for (const p of state.ownPapers) {
    const small = await shrinkPhotoDataUrl(p.data, max, quality);
    remap[p.key] = ownKey(small);
    papers.push(small);
  }
  return { remap, papers };
}

/* Custom papers are the other thing that can blow a link up. Try a few
   smaller copies, and if none fit fall back to a built-in paper so the wishes
   still travel. */
async function fitPapers(data, limit) {
  if (!data.papers.length) return { data, dropped: false };
  for (const [max, quality] of PAPER_TIERS) {
    const { remap, papers } = await shrinkPapers(max, quality);
    const next = {
      ...data,
      papers,
      candies: data.candies.map((c) => (remap[c.paper] ? { ...c, paper: remap[c.paper] } : c)),
    };
    if ((await encodePayload(next)).length <= Math.max(limit, 1)) return { data: next, dropped: false };
  }
  return {
    data: {
      ...data,
      papers: [],
      candies: data.candies.map((c) =>
        c.paper && c.paper.startsWith("own-") ? { ...c, paper: "candy-stripes" } : c,
      ),
    },
    dropped: true,
  };
}

async function loadFromHash() {
  const m = location.hash.match(/^#box=(.+)$/);
  if (!m) return false;
  try {
    const raw = await decodePayload(m[1]);
    const data = normalizeDesign(raw);
    const own = (Array.isArray(raw.papers) ? raw.papers : [])
      .filter((p) => typeof p === "string" && /^data:image\/(jpeg|webp|png);base64,/.test(p))
      .map((url) => ({ key: ownKey(url), data: url }));
    state.ownPapers = own;
    state.design = {
      to: data.to,
      from: data.from,
      lid: data.lid,
      ribbon: data.ribbon,
      filler: data.filler,
      photo: data.photo || "",
    };
    state.candies = data.candies.map((c, i) => ({
      ...makeCandy(i),
      wish: c.wish,
      paper: c.paper,
      sticker: c.sticker,
      step: "done",
      uid: `v${i}`,
    }));
    state.active = 0;
    state.mode = "lid";
    state.viewer = true;
    return true;
  } catch (err) {
    console.warn(err);
    return false;
  }
}

/* ---------- UI: steps ---------- */
const stepEls = {};
function buildSteps() {
  stepsEl.innerHTML = "";
  STEPS.forEach((step, i) => {
    const li = document.createElement("li");
    li.className = "wc-step";
    li.dataset.step = step.key;
    li.dataset.state = "later";
    const head = document.createElement("button");
    head.type = "button";
    head.className = "wc-step-head";
    head.innerHTML = `<span class="wc-dot">${i + 1}</span><span class="wc-step-name">${step.name}</span><span class="wc-step-sub"></span>`;
    head.addEventListener("click", () => {
      if (li.dataset.state === "done") goToStep(step.key);
      else if (li.dataset.state === "now") goToStep(step.key);
    });
    const body = document.createElement("div");
    body.className = "wc-step-body";

    if (step.key === "write") {
      const label = document.createElement("label");
      label.className = "wc-field";
      label.innerHTML = `<span>写在纸条上，待会儿卷进糖果里<i>0/${LIMITS.wish}</i></span>`;
      const ta = document.createElement("textarea");
      ta.rows = 3;
      ta.maxLength = LIMITS.wish;
      ta.placeholder = "愿你每天都开心";
      ta.setAttribute("aria-label", "愿望");
      ta.addEventListener("input", () => {
        const c = activeCandy();
        c.wish = ta.value.slice(0, LIMITS.wish);
        state.draftWish = c.wish;
        label.querySelector("i").textContent = `${c.wish.length}/${LIMITS.wish}`;
        if (stepEls.write) stepEls.write.sub.textContent = c.wish.trim();
        scene.setWish(c.wish);
        renderActions();
        updateDesignNote();
      });
      ta.addEventListener("focus", () => {
        if (activeCandy().step !== "write") goToStep("write");
      });
      body.appendChild(label);
      body.appendChild(ta);
      stepEls.write = { li, head, body, sub: head.querySelector(".wc-step-sub"), ta, counter: label.querySelector("i") };
    } else if (step.key === "paper") {
      const grid = document.createElement("div");
      grid.className = "wc-papers";
      grid.setAttribute("role", "radiogroup");
      grid.setAttribute("aria-label", "糖果的糖纸");
      const go = document.createElement("p");
      go.className = "wc-step-go";
      go.innerHTML = '<span class="wc-pick"></span>';
      body.appendChild(grid);
      body.appendChild(go);
      stepEls.paper = { li, head, body, sub: head.querySelector(".wc-step-sub"), grid, pick: go.querySelector(".wc-pick") };
    } else if (step.key === "sticker") {
      const grid = document.createElement("div");
      grid.className = "wc-stickers";
      grid.setAttribute("role", "radiogroup");
      grid.setAttribute("aria-label", "糖果上的贴纸");
      const go = document.createElement("p");
      go.className = "wc-step-go";
      go.innerHTML = '<span class="wc-pick"></span>';
      body.appendChild(grid);
      body.appendChild(go);
      stepEls.sticker = { li, head, body, sub: head.querySelector(".wc-step-sub"), grid, pick: go.querySelector(".wc-pick") };
    } else {
      const p = document.createElement("p");
      p.className = "wc-how";
      p.textContent = step.how || "";
      body.appendChild(p);
      stepEls[step.key] = { li, head, body, sub: head.querySelector(".wc-step-sub"), how: p };
    }

    li.appendChild(head);
    li.appendChild(body);
    stepsEl.appendChild(li);
  });
}

function updateStepStates() {
  const c = activeCandy();
  const idx = c.step === "done" ? STEPS.length : stepIndex(c.step);
  STEPS.forEach((step, i) => {
    const el = stepEls[step.key];
    if (!el) return;
    const st = c.step === "done" || i < idx ? "done" : i === idx ? "now" : "later";
    el.li.dataset.state = st;
    el.head.disabled = st === "later";
    if (st === "now") el.head.setAttribute("aria-current", "step");
    else el.head.removeAttribute("aria-current");
    let sub = "";
    if (st === "done") {
      if (step.key === "write") sub = c.wish.trim();
      else if (step.key === "paper") sub = paperName(c.paper);
      else if (step.key === "sticker") sub = c.sticker === "none" ? "不贴" : stickerOf(c.sticker).name;
    }
    el.sub.textContent = sub;
  });

  if (stepEls.write) {
    const ta = stepEls.write.ta;
    if (document.activeElement !== ta) ta.value = c.wish;
    stepEls.write.counter.textContent = `${c.wish.length}/${LIMITS.wish}`;
  }
  if (stepEls.paper && idx === stepIndex("paper")) renderPaperGrid();
  if (stepEls.sticker && idx === stepIndex("sticker")) renderStickerGrid();
  if (stepEls.paper) stepEls.paper.pick.textContent = paperName(c.paper);
  if (stepEls.sticker) {
    stepEls.sticker.pick.textContent = c.sticker === "none" ? "也可以什么都不贴" : `${stickerOf(c.sticker).name} · 点一下糖果贴上去`;
  }
  if (stepEls.box) {
    stepEls.box.how.textContent =
      c.step === "box" ? "已经做好了。把它放进盒子里吧。" : "全部做好了，在盒子里。";
  }

  stepEls.write?.li.classList.toggle("wc-made", c.step === "done");
}

function renderPaperGrid() {
  const el = stepEls.paper;
  if (!el) return;
  const c = activeCandy();
  el.grid.innerHTML = "";
  const add = (key, name, image, base) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "wc-paper";
    b.setAttribute("role", "radio");
    b.setAttribute("aria-checked", c.paper === key ? "true" : "false");
    b.title = name;
    b.setAttribute("aria-label", name);
    if (c.paper === key) b.dataset.on = "true";
    b.style.backgroundColor = base || "#eee";
    b.style.backgroundImage = `url(${image})`;
    b.addEventListener("click", () => {
      c.paper = key;
      scene.setState(sceneState());
      renderPaperGrid();
      updateStepStates();
      renderActions();
      sound.rustle();
    });
    el.grid.appendChild(b);
  };
  for (const p of PAPERS) add(p.key, p.name, `assets/papers/${p.key}-thumb.webp`, p.base);
  for (const p of state.ownPapers) add(p.key, "你的照片", p.data, "#eee");
  const upload = document.createElement("button");
  upload.type = "button";
  upload.className = "wc-paper wc-paper-own";
  upload.title = "用你自己的照片包糖果";
  upload.setAttribute("aria-label", "用你自己的照片包糖果");
  upload.innerHTML = `<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V5M7.5 9.5 12 5l4.5 4.5M5 19h14"></path></svg><span>你的照片</span>`;
  upload.addEventListener("click", () => $("#paperInput").click());
  el.grid.appendChild(upload);
}

function renderStickerGrid() {
  const el = stepEls.sticker;
  if (!el) return;
  const c = activeCandy();
  el.grid.innerHTML = "";
  for (const s of STICKERS) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "wc-sticker";
    b.setAttribute("role", "radio");
    b.setAttribute("aria-checked", c.sticker === s.key ? "true" : "false");
    b.title = s.name;
    b.setAttribute("aria-label", s.name);
    if (c.sticker === s.key) b.dataset.on = "true";
    if (s.key === "none") {
      b.innerHTML = "<span>不贴</span>";
    } else {
      const img = document.createElement("img");
      img.src = stickerDataURL(s.key);
      img.alt = "";
      img.draggable = false;
      b.appendChild(img);
    }
    b.addEventListener("click", () => {
      c.sticker = s.key;
      scene.setState(sceneState());
      renderStickerGrid();
      updateStepStates();
      renderActions();
      sound.sticker();
    });
    el.grid.appendChild(b);
  }
}

function goToStep(key) {
  const c = activeCandy();
  const target = stepIndex(key);
  const cur = c.step === "done" ? STEPS.length : stepIndex(c.step);
  if (target > cur) return;
  c.step = key;
  state.mode = "craft";
  state.progress = 0;
  state.completing = false;
  syncScene();
  renderAll();
}

function advanceStep() {
  const c = activeCandy();
  const i = stepIndex(c.step);
  const next = STEPS[i + 1];
  if (next) {
    c.step = next.key;
    state.progress = 0;
    state.completing = false;
    state.mode = "craft";
    if (next.key === "box") sound.chime();
  } else {
    c.step = "done";
    state.mode = "box";
  }
  syncScene();
  renderAll();
}

const HAND_DURATION = { pinch: 1.1, crimp: 2.2, cut: 3.4 };

function completeHand() {
  if (state.completing) return;
  const c = activeCandy();
  if (!isHand(c.step) || state.mode !== "craft") return;
  state.completing = true;
  const step = c.step;
  if (step === "slip") sound.slip();
  else if (step === "glue") sound.glue();
  else if (step === "roll") sound.roll();
  else if (step === "pinch") sound.pinch();
  else if (step === "crimp") sound.crimp();
  else if (step === "cut") sound.snip();
  else if (step === "sticker") sound.sticker();
  renderActions();

  const duration = HAND_DURATION[step];
  if (!duration) {
    state.progress = 1;
    syncScene();
    setTimeout(() => {
      if (state.completing) {
        state.completing = false;
        advanceStep();
      }
    }, 420);
    return;
  }

  // let the two ends be worked in turn at the reference's pace
  const start = state.progress || 0;
  const t0 = performance.now();
  const animate = (now) => {
    if (!state.completing) return;
    const p = Math.min(1, start + (1 - start) * ((now - t0) / (duration * 1000)));
    state.progress = p;
    syncScene();
    if (p < 1) {
      requestAnimationFrame(animate);
    } else {
      state.completing = false;
      advanceStep();
    }
  };
  requestAnimationFrame(animate);
}

/* ---------- pointer ---------- */
let lastRustle = 0;
function handlePointer(ev) {
  if (state.viewer) return;
  if (ev.mode !== "craft") return;
  const c = activeCandy();
  if (!isHand(c.step)) return;
  if (ev.type === "move") {
    if (state.completing) return;
    const amount = Math.abs(ev.dx) + Math.abs(ev.dy);
    if (amount < 1) return;
    state.progress = Math.min(1, state.progress + amount / 330);
    syncScene();
    renderActions();
    const now = performance.now();
    if (now - lastRustle > 120) {
      lastRustle = now;
      if (c.step === "glue") sound.glue();
      else if (c.step === "cut") sound.snip();
      else if (c.step === "crimp") sound.crimp();
      else sound.rustle();
    }
    if (state.progress >= 1) completeHand();
  }
  if (ev.type === "up") {
    if (c.step === "sticker" && ev.moved < 10 && !state.completing) {
      state.progress = 1;
      syncScene();
      completeHand();
    }
  }
}

/* ---------- actions / hints ---------- */
function renderActions() {
  const c = activeCandy();
  const idx = currentStepIndex();
  const parts = [];
  if (state.viewer) {
    if (state.mode === "lid") parts.push({ label: "打开盒盖", primary: true, action: openBox });
    else if (state.mode === "box") parts.push({ label: "盖上盒盖", primary: true, action: closeLid });
    parts.push({ label: "自己做一盒", quiet: true, action: () => { location.href = location.pathname; } });
    actionsEl.innerHTML = "";
    for (const p of parts) addAction(p);
    return;
  }
  if (state.mode === "box") {
    parts.push({ label: "盖上盒盖", primary: true, action: closeLid });
    parts.push({ label: "回到糖果", quiet: true, action: backToCandy });
    actionsEl.innerHTML = "";
    for (const p of parts) addAction(p);
    return;
  }
  if (state.mode === "lid") {
    parts.push({ label: "打开盒盖", primary: true, action: openBox });
    actionsEl.innerHTML = "";
    for (const p of parts) addAction(p);
    return;
  }

  if (c.step === "write") {
    parts.push({ label: "把它卷起来", primary: true, disabled: !c.wish.trim(), action: advanceStep });
  } else if (c.step === "paper") {
    parts.push({ label: "翻过来", primary: true, action: advanceStep });
  } else if (c.step === "box") {
    parts.push({ label: "放进盒子", primary: true, action: putInBox });
  } else if (c.step === "done") {
    parts.push({ label: "盖上盒盖", primary: true, action: closeLid });
    parts.push({ label: "回到糖果", quiet: true, action: backToCandy });
  } else if (isHand(c.step) && !state.completing) {
    parts.push({ label: "帮我做", quiet: true, action: completeHand });
  }
  if (c.step !== "done" && idx > 0 && idx < STEPS.length - 1 && !state.completing) {
    // the panel already offers "帮我做完"
  }
  if (c.step !== "done" && state.mode === "craft" && idx > 0) {
    parts.push({ label: "看看盒子", quiet: true, action: openBox });
  }
  actionsEl.innerHTML = "";
  for (const p of parts) addAction(p);
}

function addAction(p) {
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = p.label;
  b.className = p.primary ? "wc-go" : "wc-quiet";
  if (p.disabled) b.disabled = true;
  b.addEventListener("click", p.action);
  actionsEl.appendChild(b);
}

function renderHint() {
  const c = activeCandy();
  let text = "";
  if (state.viewer) {
    text = state.mode === "lid" ? "点一下盒盖，把它打开" : state.mode === "box" ? "点一颗糖果，撕开看看" : "给你的一盒愿望糖果";
  } else if (state.mode === "box") {
    text = "点一颗糖果，看看里面的愿望";
  } else if (state.mode === "lid") {
    text = "它就会这样送到对方手里";
  } else if (c.step === "write") {
    text = c.wish.trim() ? "然后把它卷起来" : "在纸条上写下愿望";
  } else if (c.step === "done") {
    text = "都做好了";
  } else {
    text = STEPS[stepIndex(c.step)]?.hint || "";
  }
  hintEl.textContent = text;
}

/* ---------- box / lid / read ---------- */
function openBox() {
  state.mode = "box";
  syncScene();
  renderAll();
  if (state.viewer) renderViewer();
  sound.lid();
}
function closeLid() {
  state.mode = "lid";
  syncScene();
  renderAll();
  if (state.viewer) renderViewer();
  sound.lid();
}
function backToCandy() {
  const c = activeCandy();
  state.mode = "craft";
  if (c.step === "done") c.step = "box";
  state.progress = 0;
  syncScene();
  renderAll();
}
function putInBox() {
  const c = activeCandy();
  c.step = "done";
  state.mode = "box";
  state.progress = 0;
  syncScene();
  renderAll();
  sound.lid();
  sound.chime();
}

let readDrag = null;
function openRead(index) {
  const c = state.candies[index];
  if (!c) return;
  state.readIndex = index;
  const img = paperImage(c.paper);
  $("#readHalfL").style.backgroundImage = `url("${img}")`;
  $("#readHalfR").style.backgroundImage = `url("${img}")`;
  const st = c.sticker !== "none" ? stickerDataURL(c.sticker) : "";
  $("#readSticker").style.backgroundImage = st ? `url("${st}")` : "none";
  $("#readSticker").style.display = st ? "block" : "none";
  $("#readWish").textContent = c.wish.trim() || "（这颗糖果里没有写愿望）";
  $("#readFrom").textContent = state.design.from ? `来自 ${state.design.from}` : "";
  const card = $(".wc-read-card");
  delete card.dataset.torn;
  $("#readOverlay").hidden = false;
  $("#tearBtn").hidden = false;
  $("#rewrapBtn").hidden = true;
  $("#readHint").textContent = "把两端往外拉，撕开糖果";
  sound.rustle();
  setTimeout(() => $("#readClose").focus(), 30);
}

function tearRead() {
  const card = $(".wc-read-card");
  if (!card || card.dataset.torn !== undefined) return;
  card.dataset.torn = "1";
  $("#tearBtn").hidden = true;
  $("#rewrapBtn").hidden = false;
  $("#readHint").textContent = "愿望在这里";
  sound.tear();
}
function rewrapRead() {
  const card = $(".wc-read-card");
  delete card.dataset.torn;
  $("#tearBtn").hidden = false;
  $("#rewrapBtn").hidden = true;
  $("#readHint").textContent = "把两端往外拉，撕开糖果";
}
function closeRead() {
  $("#readOverlay").hidden = true;
  state.readIndex = -1;
}

/* ---------- design panel ---------- */
function renderLidSwatches() {
  const wrap = $("#lidSwatches");
  wrap.innerHTML = "";
  for (const p of LID_PAPERS) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "wc-paper";
    b.setAttribute("role", "radio");
    b.setAttribute("aria-checked", state.design.lid === p.key ? "true" : "false");
    b.title = p.name;
    b.setAttribute("aria-label", p.name);
    if (state.design.lid === p.key) b.dataset.on = "true";
    b.style.backgroundColor = p.base;
    b.style.backgroundImage = `url(assets/papers/${p.key}-thumb.webp)`;
    b.addEventListener("click", () => {
      state.design.lid = p.key;
      scene.setDesign(state.design);
      syncScene();
      renderLidSwatches();
      renderHeader();
      updateDesignNote();
      sound.rustle();
    });
    wrap.appendChild(b);
  }
}

function renderFillerChips() {
  const wrap = $("#fillerChips");
  wrap.innerHTML = "";
  for (const f of FILLERS) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "wc-chip";
    b.setAttribute("role", "radio");
    b.setAttribute("aria-checked", state.design.filler === f.key ? "true" : "false");
    if (state.design.filler === f.key) b.dataset.on = "true";
    const sw = document.createElement("span");
    sw.className = "wc-shreds";
    sw.setAttribute("aria-hidden", "true");
    sw.style.background = `conic-gradient(${f.colors.map((c, i) => `${c} ${(i / f.colors.length) * 360}deg ${((i + 1) / f.colors.length) * 360}deg`).join(", ")})`;
    b.appendChild(sw);
    b.appendChild(document.createTextNode(f.name));
    b.addEventListener("click", () => {
      state.design.filler = f.key;
      scene.setDesign(state.design);
      syncScene();
      renderFillerChips();
      renderHeader();
      updateDesignNote();
      sound.rustle();
    });
    wrap.appendChild(b);
  }
}

function ribbonStyle(r) {
  if (r.kind === "none") return "";
  if (r.kind === "check") {
    return `repeating-linear-gradient(0deg, ${r.color} 0 7px, ${r.light} 7px 14px), repeating-linear-gradient(90deg, ${r.color} 0 7px, ${r.light} 7px 14px)`;
  }
  return `linear-gradient(135deg, ${r.dark} 0%, ${r.color} 26%, #fff9ee 46%, ${r.color} 62%, ${r.dark} 100%)`;
}

function renderRibbons() {
  const wrap = $("#ribbonSwatches");
  wrap.innerHTML = "";
  for (const r of RIBBONS) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "wc-ribbon";
    b.setAttribute("role", "radio");
    b.setAttribute("aria-checked", state.design.ribbon === r.key ? "true" : "false");
    b.title = r.name;
    b.setAttribute("aria-label", r.name);
    if (state.design.ribbon === r.key) b.dataset.on = "true";
    if (r.key === "none") {
      b.dataset.none = "true";
      b.textContent = "无";
    } else {
      b.style.backgroundImage = ribbonStyle(r);
    }
    b.addEventListener("click", () => {
      state.design.ribbon = r.key;
      scene.setDesign(state.design);
      syncScene();
      renderRibbons();
      renderHeader();
      updateDesignNote();
      sound.rustle();
    });
    wrap.appendChild(b);
  }
}

function renderPhotoControl() {
  const wrap = $("#photoControl");
  wrap.innerHTML = "";
  if (state.design.photo) {
    const row = document.createElement("div");
    row.className = "wc-photo-on";
    const thumb = document.createElement("span");
    thumb.className = "wc-photo-thumb";
    thumb.style.backgroundImage = `url(${state.design.photo})`;
    const text = document.createElement("span");
    text.className = "wc-photo-text";
    text.textContent = "你的照片在盒盖上";
    const change = document.createElement("button");
    change.type = "button";
    change.className = "wc-link";
    change.textContent = "换一张";
    change.addEventListener("click", () => $("#photoInput").click());
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "wc-link";
    remove.textContent = "拿掉";
    remove.addEventListener("click", () => {
      state.design.photo = "";
      scene.setDesign(state.design);
      syncScene();
      renderPhotoControl();
      renderHeader();
      updateDesignNote();
    });
    row.append(thumb, text, change, remove);
    wrap.appendChild(row);
  } else {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "wc-chip";
    b.innerHTML = `<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4.5" width="17" height="15" rx="2.5"></rect><circle cx="9" cy="10" r="1.6"></circle><path d="m4.5 17.5 4.8-4.6 3.4 3.1 2.6-2.3 4.2 3.8"></path></svg><span>把你的照片放在盒盖上</span>`;
    b.addEventListener("click", () => $("#photoInput").click());
    wrap.appendChild(b);
  }
}

function updateDesignNote() {
  const d = state.design;
  const f = fillerOf(d.filler).name;
  const l = paperName(d.lid);
  const r = ribbonOf(d.ribbon);
  let text = `躺在${f}纸屑上，装在${l}的盒子里`;
  if (d.photo) text += "，盒盖上是你的照片";
  if (r.key !== "none") text += `，系着${r.name}`;
  text += "。";
  $("#designNote").textContent = text;
}

/* ---------- header / share ---------- */
function renderHeader() {
  const c = activeCandy();
  const multi = state.candies.length > 1;
  const idx = currentStepIndex();
  $("#makeTitle").textContent = multi ? `制作第 ${state.active + 1} 颗糖果` : "制作糖果";
  $("#stepCounter").textContent = c.step === "done" ? "做好了，在盒子里" : `第 ${Math.min(idx + 1, STEPS.length)} 步，共 ${STEPS.length} 步`;
  $("#madeNote").hidden = c.step !== "done";
  $("#finishForMe").hidden = !(idx > 0 && idx < STEPS.length - 1 && c.step !== "done");
  $("#lidName").textContent = paperName(state.design.lid) + (state.design.photo ? "，带照片" : "");
  $("#ribbonName").textContent = ribbonOf(state.design.ribbon).name;
  $("#tagLabel").textContent = state.design.ribbon === "none" ? "写给谁，来自谁" : "系在吊牌上";
  $("#candyCount").textContent = `${state.candies.length} 颗在盒子里`;
}

function renderCandyList() {
  const list = $("#candyList");
  const multi = state.candies.length > 1;
  list.hidden = !multi;
  if (!multi) return;
  const wrap = $("#sweets");
  wrap.innerHTML = "";
  state.candies.forEach((c, i) => {
    const row = document.createElement("div");
    row.className = "wc-candy";
    if (i === state.active && state.mode !== "box" && state.mode !== "lid") row.dataset.on = "true";
    const pick = document.createElement("button");
    pick.type = "button";
    pick.className = "wc-candy-pick";
    pick.setAttribute("role", "tab");
    pick.setAttribute("aria-selected", i === state.active ? "true" : "false");
    const sweet = document.createElement("span");
    sweet.className = "wc-sweet";
    sweet.style.backgroundColor = paperById(c.paper).base || "#eee";
    sweet.style.backgroundImage = `url(${paperImage(c.paper)})`;
    const name = document.createElement("span");
    name.className = "wc-candy-name";
    name.textContent = c.wish.trim() || `第 ${i + 1} 颗：还没写愿望`;
    pick.append(sweet, name);
    if (c.step !== "done") {
      const st = document.createElement("span");
      st.className = "wc-candy-state";
      st.textContent = "制作中";
      pick.appendChild(st);
    }
    pick.addEventListener("click", () => {
      state.active = i;
      state.mode = "craft";
      state.progress = 0;
      if (c.step === "done") c.step = "box";
      syncScene();
      renderAll();
    });
    row.appendChild(pick);
    if (i === state.active) {
      const rm = document.createElement("button");
      rm.type = "button";
      rm.className = "wc-link";
      rm.textContent = "拿出盒子";
      rm.setAttribute("aria-label", `把第 ${i + 1} 颗糖果拿出盒子`);
      rm.addEventListener("click", () => {
        if (state.candies.length <= 1) return;
        state.candies.splice(i, 1);
        state.active = Math.min(state.active, state.candies.length - 1);
        state.mode = "craft";
        syncScene();
        renderAll();
      });
      row.appendChild(rm);
    }
    wrap.appendChild(row);
  });
}

function payload() {
  const d = state.design;
  const data = {
    v: 1,
    to: d.to,
    from: d.from,
    lid: d.lid,
    ribbon: d.ribbon,
    filler: d.filler,
    candies: state.candies.map((c) => ({ wish: c.wish, paper: c.paper, sticker: c.sticker })),
    papers: state.ownPapers.map((p) => p.data),
  };
  if (d.photo) data.photo = d.photo;
  return data;
}

/* Chat apps (WeChat especially) choke on very long links, so trade the
   #box= URL for a spoo.me short one. is.gd/v.gd are not used: is.gd is
   blocked on many mainland China networks and v.gd intercepts every visit
   with a preview page full of base64. When spoo.me is unreachable the app
   keeps a usable direct link instead (see makeLink). */
const shortLinkCache = new Map();

function cleanShort(value) {
  const short = typeof value === "string" ? value.trim() : "";
  if (!/^https?:\/\/\S+$/.test(short)) return null;
  return short.replace(/^http:\/\//i, "https://");
}

async function requestShortLink(url) {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), 10000);
  try {
    const res = await fetch("https://spoo.me/", {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/x-www-form-urlencoded" },
      body: "url=" + encodeURIComponent(url),
      signal: ctl.signal,
    });
    if (!res.ok) return null;
    const data = await res.json();
    return cleanShort(data && data.short_url);
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function shortenLink(url) {
  if (url.length < 160) return null;
  const hit = shortLinkCache.get(url);
  if (hit) return hit;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    if (attempt) await new Promise((r) => setTimeout(r, 900));
    const short = await requestShortLink(url);
    if (short) {
      shortLinkCache.set(url, short);
      return short;
    }
  }
  return null;
}

async function makeLink() {
  state.makingLink = true;
  state.photoOmitted = false;
  state.papersSwapped = false;
  const isLocal = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  renderShare();
  try {
    const base = location.origin + location.pathname;
    const budget = SHARE_URL_MAX - base.length - 5; // room for "#box="
    const data = payload();
    const photo = data.photo;
    // measure the box first, then give the photo whatever room is left
    delete data.photo;

    if (data.papers.length) {
      const fitted = await fitPapers(data, budget - (photo ? 1200 : 0));
      Object.assign(data, fitted.data);
      state.papersSwapped = fitted.dropped;
    }

    let encoded = await encodePayload(data);
    if (photo) {
      let chosen = "";
      for (const [size, quality] of PHOTO_TIERS) {
        const small = await squarePhotoDataUrl(photo, size, quality);
        if (!small) break;
        const attempt = await encodePayload({ ...data, photo: small });
        if (attempt.length <= budget) {
          chosen = small;
          encoded = attempt;
          break;
        }
      }
      if (chosen) data.photo = chosen;
      else state.photoOmitted = true;
    }

    state.fullLink = `${base}#box=${encoded}`;
    // don't waste a request on local previews, short links there would be useless
    state.link = (isLocal ? null : await shortenLink(state.fullLink)) || state.fullLink;
    state.linkShort = state.link !== state.fullLink;
    // If no shortener answered, a 4–5k photo link is unusable in chat apps.
    // Drop the lid photo so the direct GitHub Pages link stays pasteable.
    if (!state.linkShort && !isLocal && data.photo && state.fullLink.length > 1200) {
      const plain = { ...data };
      delete plain.photo;
      const plainEncoded = await encodePayload(plain);
      if (plainEncoded.length < encoded.length) {
        state.fullLink = `${base}#box=${plainEncoded}`;
        state.link = state.fullLink;
        state.photoOmitted = true;
      }
    }
    state.linkStamp = JSON.stringify(payload());
  } catch (err) {
    console.warn(err);
    state.link = null;
    state.fullLink = null;
    state.linkShort = false;
  } finally {
    state.makingLink = false;
  }
  renderShare();
  toast(
    !state.link
      ? "生成链接失败，请再试一次"
      : state.linkShort
        ? "短链接已生成"
        : isLocal
          ? "分享链接已生成"
          : state.photoOmitted
            ? "短链接没响应，已换成不带照片的直链"
            : "短链接服务没响应，先用完整链接"
  );
}

function renderShare() {
  if (state.viewer) {
    $("#shareBar").hidden = true;
    return;
  }
  $("#shareBar").hidden = false;
  const wrap = $("#shareContent");
  const incomplete = state.candies.findIndex((c) => c.step !== "done");
  const allDone = incomplete < 0;
  const c = activeCandy();
  wrap.innerHTML = "";
  if (state.makingLink) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "wc-button wc-make";
    b.disabled = true;
    b.textContent = "正在生成短链接…";
    wrap.appendChild(b);
    return;
  }
  if (!allDone) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "wc-button wc-make";
    b.disabled = true;
    b.textContent = state.candies.length > 1 ? `完成第 ${incomplete + 1} 颗糖果后就能生成链接` : "完成糖果后就能生成链接";
    wrap.appendChild(b);
  } else if (!state.link) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "wc-button wc-make";
    b.textContent = "生成分享链接";
    b.addEventListener("click", makeLink);
    wrap.appendChild(b);
  } else {
    const done = document.createElement("div");
    done.className = "wc-done";
    const url = document.createElement("div");
    url.className = "wc-url";
    const input = document.createElement("input");
    input.type = "text";
    input.readOnly = true;
    input.value = state.link;
    input.setAttribute("aria-label", "分享链接");
    input.addEventListener("focus", () => input.select());
    const copy = document.createElement("button");
    copy.type = "button";
    copy.className = "wc-button";
    copy.textContent = "复制";
    copy.addEventListener("click", async () => {
      let ok = false;
      try {
        await navigator.clipboard.writeText(input.value);
        ok = true;
      } catch {
        try {
          input.focus();
          input.select();
          input.setSelectionRange(0, input.value.length);
          ok = document.execCommand("copy");
        } catch {
          ok = false;
        }
      }
      copy.textContent = ok ? "已复制" : "请长按复制";
      if (!ok) toast("长按链接选中后复制");
      setTimeout(() => (copy.textContent = "复制"), ok ? 1600 : 2600);
    });
    url.append(input, copy);
    const actions = document.createElement("div");
    actions.className = "wc-actions";
    const open = document.createElement("a");
    open.className = "wc-link";
    open.href = state.link;
    open.target = "_blank";
    open.rel = "noopener noreferrer";
    open.textContent = "打开";
    actions.appendChild(open);
    if (navigator.share) {
      const send = document.createElement("button");
      send.type = "button";
      send.className = "wc-link";
      send.textContent = "发送";
      send.addEventListener("click", () => {
        navigator.share({ title: "一盒愿望糖果", text: "我给你做了一盒纸糖果，每一颗里都卷着一个愿望。撕开看看吧。", url: input.value }).catch(() => {});
      });
      actions.appendChild(send);
    }
    if (state.linkShort) {
      const toggle = document.createElement("button");
      toggle.type = "button";
      toggle.className = "wc-link";
      toggle.textContent = "查看完整链接";
      toggle.addEventListener("click", () => {
        const full = input.value === state.link;
        input.value = full ? state.fullLink : state.link;
        open.href = input.value;
        toggle.textContent = full ? "用短链接" : "查看完整链接";
        input.focus();
      });
      actions.appendChild(toggle);
    }
    if (state.linkStamp !== JSON.stringify(payload()) || !state.linkShort) {
      const remade = document.createElement("button");
      remade.type = "button";
      remade.className = "wc-link";
      remade.textContent = "重新生成";
      remade.addEventListener("click", makeLink);
      actions.appendChild(remade);
    }
    done.append(url, actions);
    const note = document.createElement("p");
    note.className = "wc-share-note";
    if (state.photoOmitted) {
      note.textContent =
        "短链接服务没响应，这次先把盒盖照片去掉了，换成一条在国内也能直接打开的链接；网络好的时候点“重新生成”就能带上照片。";
    } else if (state.papersSwapped) {
      note.textContent = "自定义糖纸太大，这条链接里先用普通糖纸代替，愿望和糖果都还在。";
    } else if (state.linkShort) {
      note.textContent = "已经换成短链接，微信里可以直接粘贴；打开后会跳回这盒糖果。";
    } else if (/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)) {
      note.textContent = "本地预览的链接只能在这台电脑打开；发布到 GitHub Pages 后才能换成短链接分享。";
    } else if (state.fullLink && state.fullLink.length > 7800) {
      note.textContent = "链接还是太长，微信里可能打不开；把盒盖照片删掉或换小一点，再点“重新生成”。";
    } else {
      note.textContent = state.design.photo
        ? "短链接服务暂时没响应，这是完整链接；盖子上的照片已经压小，稍后点“重新生成”再试一次。"
        : "短链接服务暂时没响应，这是完整链接，比较长；稍后点“重新生成”再试一次。";
    }
    done.appendChild(note);
    wrap.appendChild(done);
  }
}

/* ---------- all renders ---------- */
function syncScene() {
  scene.setState(sceneState());
}
function sceneState() {
  return {
    mode: state.mode,
    step: activeCandy().step,
    progress: state.progress,
    candy: activeCandy(),
    design: state.design,
    activeIndex: state.active,
    doneCandies: state.candies.filter((c) => c.step === "done"),
  };
}

function renderAll() {
  const c = activeCandy();
  if (state.draftWish && c.step === "write" && !c.wish) c.wish = state.draftWish;
  renderHeader();
  renderCandyList();
  updateStepStates();
  renderHint();
  renderActions();
  renderPhotoControl();
  updateDesignNote();
  renderShare();
  syncScene();
}

/* ---------- viewer ---------- */
function renderViewer() {
  $("#candyList").hidden = true;
  $("#makingSection").hidden = true;
  $("#boxSection").hidden = true;
  $("#bowSection").hidden = true;
  $("#shareBar").hidden = true;
  $("#viewerSection").hidden = false;
  const d = state.design;
  $(".wc-head h1").textContent = "一盒愿望糖果";
  $(".wc-head p").textContent = "有人亲手做了一盒纸糖果，每一颗里都卷着一个愿望。打开盒盖，再一颗颗撕开吧。";
  $("#viewerText").textContent = d.to ? `这是给 ${d.to} 的。` : "这是给你的。";
  $("#viewerNames").textContent = d.from ? `来自 ${d.from}` : "";
  const btn = $("#viewerOpen");
  btn.textContent = state.mode === "lid" ? "打开盒盖" : "盖上盒盖";
  btn.onclick = () => {
    if (state.mode === "lid") openBox();
    else closeLid();
  };
  $("#viewerMake").onclick = (e) => {
    e.preventDefault();
    location.href = location.pathname;
  };
  renderHint();
  renderActions();
  syncScene();
}

/* ---------- files ---------- */
function imageToDataURL(file, maxW, maxH, quality = 0.84) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith("image/") || file.size > 40 * 1024 * 1024) {
      reject(new Error("这个文件用不了，试试 JPG 或 PNG 图片。"));
      return;
    }
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      try {
        const r = Math.min(maxW / img.width, maxH / img.height);
        const w = Math.max(1, Math.round(img.width * r));
        const h = Math.max(1, Math.round(img.height * r));
        const c = document.createElement("canvas");
        c.width = w;
        c.height = h;
        const ctx = c.getContext("2d");
        ctx.fillStyle = "#fff";
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        resolve(c.toDataURL("image/jpeg", quality));
      } catch (err) {
        reject(err);
      } finally {
        URL.revokeObjectURL(url);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("这张图片读不出来。"));
    };
    img.src = url;
  });
}

async function addOwnPaper(file) {
  try {
    const data = await imageToDataURL(file, 640, 480, 0.86);
    const key = ownKey(data);
    if (!state.ownPapers.some((p) => p.key === key)) {
      state.ownPapers.push({ key, data });
      await scene.registerPaper(key, data);
    }
    const c = activeCandy();
    c.paper = key;
    if (c.step === "write" || c.step === "slip") c.step = "paper";
    scene.setState(sceneState());
    renderAll();
    sound.rustle();
  } catch (err) {
    toast(err.message || "这张图片用不了。");
  }
}

/* ---------- init ---------- */
/* The gate normally lives in index.html so a cached module cannot break it.
   This copy only runs for an older cached page that has no inline wiring. */
const GATE_CODE = "0316";
const GATE_KEY = "wc-gate-v1";

function legacyGate() {
  const gate = $("#gate");
  if (!gate) return Promise.resolve();
  let open = false;
  try {
    open = sessionStorage.getItem(GATE_KEY) === "ok";
  } catch (e) {}
  if (open) {
    document.documentElement.classList.add("wc-unlocked");
    gate.remove();
    return Promise.resolve();
  }
  const form = $("#gateForm");
  const code = $("#gateCode");
  const err = $("#gateError");
  app.setAttribute("inert", "");
  code.addEventListener("input", () => {
    code.value = code.value.replace(/\D/g, "").slice(0, 4);
    err.textContent = "";
  });
  setTimeout(() => {
    try {
      code.focus({ preventScroll: true });
    } catch (e) {}
  }, 80);
  return new Promise((resolve) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const value = code.value.replace(/\D/g, "");
      if (value !== GATE_CODE) {
        err.textContent = value ? "暗号不对，再试一次。" : "请输入四位数字。";
        gate.classList.remove("wc-shake");
        void gate.offsetWidth;
        gate.classList.add("wc-shake");
        setTimeout(() => gate.classList.remove("wc-shake"), 420);
        code.select();
        return;
      }
      try {
        sessionStorage.setItem(GATE_KEY, "ok");
      } catch (e) {}
      document.documentElement.classList.add("wc-unlocked");
      app.removeAttribute("inert");
      gate.setAttribute("data-out", "1");
      gate.setAttribute("aria-hidden", "true");
      setTimeout(() => gate.remove(), 420);
      resolve();
    });
  });
}

async function init() {
  if (window.__wcGate) await window.__wcGate;
  else await legacyGate();
  const fromHash = await loadFromHash();
  if (fromHash) {
    for (const p of state.ownPapers) await scene.registerPaper(p.key, p.data);
  }
  buildSteps();

  $("#photoInput").addEventListener("change", async (e) => {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (!f) return;
    try {
      state.design.photo = await imageToDataURL(f, 640, 640, 0.84);
      scene.setDesign(state.design);
      syncScene();
      renderPhotoControl();
      renderHeader();
      updateDesignNote();
      renderShare();
    } catch (err) {
      toast(err.message || "这张图片用不了。");
    }
  });

  $("#paperInput").addEventListener("change", async (e) => {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (f) await addOwnPaper(f);
  });

  $("#soundBtn").addEventListener("click", () => {
    sound.setEnabled(!sound.enabled);
    updateSoundButton();
  });
  updateSoundButton();

  $("#foldBtn").addEventListener("click", () => {
    const collapsed = app.dataset.collapsed === "1";
    if (collapsed) delete app.dataset.collapsed;
    else app.dataset.collapsed = "1";
    $("#foldBtn").setAttribute("aria-expanded", collapsed ? "true" : "false");
    $("#foldBtn").setAttribute("aria-label", collapsed ? "收起菜单" : "展开菜单");
  });

  $("#addAnother").addEventListener("click", addCandy);
  $("#addAnotherTop").addEventListener("click", addCandy);
  $("#toInput").addEventListener("input", (e) => {
    state.design.to = cleanName(e.target.value, LIMITS.to);
    e.target.value = state.design.to;
    scene.setDesign(state.design);
    updateDesignNote();
    renderShare();
  });
  $("#fromInput").addEventListener("input", (e) => {
    state.design.from = cleanName(e.target.value, LIMITS.from);
    e.target.value = state.design.from;
    scene.setDesign(state.design);
    updateDesignNote();
    renderShare();
  });

  $("#finishForMe").addEventListener("click", autoFinish);

  $("#tearBtn").addEventListener("click", tearRead);
  $("#rewrapBtn").addEventListener("click", rewrapRead);
  $("#readClose").addEventListener("click", closeRead);
  $("#readOverlay").addEventListener("click", (e) => {
    if (e.target === $("#readOverlay")) closeRead();
  });
  $("#readCandy").addEventListener("pointerdown", (e) => {
    readDrag = { x: e.clientX, y: e.clientY, moved: 0 };
  });
  window.addEventListener("pointermove", (e) => {
    if (!readDrag) return;
    readDrag.moved += Math.hypot(e.clientX - readDrag.x, e.clientY - readDrag.y);
    readDrag.x = e.clientX;
    readDrag.y = e.clientY;
    if (readDrag.moved > 48) {
      readDrag = null;
      tearRead();
    }
  });
  window.addEventListener("pointerup", () => {
    readDrag = null;
  });
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !$("#readOverlay").hidden) closeRead();
  });

  $("#toInput").value = state.design.to;
  $("#fromInput").value = state.design.from;

  if (state.viewer) {
    renderViewer();
    document.title = "一盒愿望糖果";
  } else {
    renderLidSwatches();
    renderFillerChips();
    renderRibbons();
    renderAll();
  }
}

function addCandy() {
  if (state.candies.length >= MAX_CANDIES) {
    toast("盒子满了：最多 12 颗糖果。");
    return;
  }
  const c = makeCandy(state.candies.length);
  c.uid = `c${Date.now().toString(36)}${state.candies.length}`;
  state.candies.push(c);
  state.active = state.candies.length - 1;
  state.mode = "craft";
  state.progress = 0;
  syncScene();
  renderAll();
  setTimeout(() => {
    if (window.matchMedia("(min-width: 861px)").matches) stepEls.write?.ta.focus();
  }, 40);
}

async function autoFinish() {
  const c = activeCandy();
  let idx = stepIndex(c.step);
  if (idx < 0 || idx >= STEPS.length - 1) return;
  const btn = $("#finishForMe");
  btn.disabled = true;
  const target = STEPS.length - 1; // stop at "box"
  while (idx < target) {
    const step = STEPS[idx];
    c.step = step.key;
    state.progress = 0;
    state.mode = "craft";
    syncScene();
    renderAll();
    if (step.hand) {
      for (let k = 1; k <= 8; k++) {
        state.progress = k / 8;
        syncScene();
        if (k === 2) {
          if (step.key === "glue") sound.glue();
          else if (step.key === "cut") sound.snip();
          else if (step.key === "crimp") sound.crimp();
          else sound.rustle();
        }
        await new Promise((r) => setTimeout(r, 90));
      }
    } else {
      await new Promise((r) => setTimeout(r, 420));
    }
    idx += 1;
  }
  c.step = "box";
  state.progress = 0;
  state.mode = "craft";
  syncScene();
  renderAll();
  btn.disabled = false;
}

function updateSoundButton() {
  const b = $("#soundBtn");
  b.setAttribute("aria-pressed", sound.enabled ? "true" : "false");
  b.setAttribute("aria-label", sound.enabled ? "声音开" : "声音关");
  b.title = sound.enabled ? "声音开" : "声音关";
  b.querySelector(".wc-sound-wave").style.display = sound.enabled ? "" : "none";
  b.querySelector(".wc-sound-off").style.display = sound.enabled ? "none" : "";
}

window.__wcBooted = true;

init();
