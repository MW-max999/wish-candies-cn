import * as THREE from "../assets/vendor/three.module.min.js";
import { PAPERS, LID_PAPERS, paperOf, stickerOf, fillerOf, ribbonOf, STEPS, stepIndex, FILLERS } from "./data.js";
import { stickerCanvas } from "./stickers.js";

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
const damp = (current, target, lambda, dt) => current + (target - current) * (1 - Math.exp(-lambda * dt));
const TAU = Math.PI * 2;

function makeCanvas(w, h) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return c;
}

function roundRect(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

function contactShadowTexture() {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(128, 128, 4, 128, 128, 126);
  g.addColorStop(0, "rgba(50,32,16,.42)");
  g.addColorStop(0.35, "rgba(50,32,16,.22)");
  g.addColorStop(0.7, "rgba(50,32,16,.07)");
  g.addColorStop(1, "rgba(50,32,16,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(c);
}

function satinMaterial(color, dark) {
  const m = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(color),
    roughness: 0.32,
    metalness: 0.02,
    sheen: 0.65,
    sheenColor: new THREE.Color(dark || "#ffffff"),
    sheenRoughness: 0.5,
    clearcoat: 0.25,
    clearcoatRoughness: 0.5,
  });
  return m;
}

function shuffleSeeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export class WishScene {
  constructor(container, opts = {}) {
    this.container = container;
    this.onReady = opts.onReady || (() => {});
    this.onCandyPick = opts.onCandyPick || (() => {});
    this.onLidPick = opts.onLidPick || (() => {});
    this.onPointer = opts.onPointer || (() => {});
    this.onFail = opts.onFail || (() => {});
    this.state = null;
    this.mode = "craft";
    this.step = "write";
    this.progress = 0;
    this.design = null;
    this.doneCandies = [];
    this.activeIndex = 0;
    this.ready = false;
    this.t = 0;
    this.last = performance.now();
    this.pointerDown = false;
    this.drag = null;
    this.sounds = opts.sound || null;
    this.lidOpen = true;
    this.sheetFlip = 0;
    this.animProgress = 0;
    this.animTime = 0;
    this._animStep = null;
    this._slipP = -1;
    this._sheetP = -1;
    this.paperKey = PAPERS[0].key;
    this.stickerKey = "heart";
    this.textures = {};
    this.paperTextures = {};
    this.backTextures = {};
    this.candyParams = { pinch: 0, crimp: 0, cut: 0, sticker: 0, roll: 0 };
    this.targetParams = { pinch: 0, crimp: 0, cut: 0, sticker: 0, roll: 0 };
    this.geometryDirty = true;
    this.lastGeo = "";
    this.layout = {};
    this.tools = {};
    this.lidTarget = { open: true };
    this.readMode = false;
    this.miniLayout = [];
    this.init();
  }

  async init() {
    try {
      this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "high-performance" });
    } catch (err) {
      this.onFail();
      return;
    }
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 0.98;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.domElement.className = "wc-canvas";
    this.container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color("#f6eddd");

    this.camera = new THREE.PerspectiveCamera(33, 1, 0.1, 100);
    this.camera.position.set(0, 9.6, 10.5);
    this.camera.lookAt(0, 0.1, 0.3);

    this.scene.add(new THREE.HemisphereLight(0xfff9ef, 0xd3bea2, 0.92));
    this.scene.add(new THREE.AmbientLight(0xfff8ee, 0.32));
    const sun = new THREE.DirectionalLight(0xfff3e2, 1.85);
    sun.position.set(-4.5, 9.5, 6.5);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.camera.left = -7;
    sun.shadow.camera.right = 7;
    sun.shadow.camera.top = 7;
    sun.shadow.camera.bottom = -7;
    sun.shadow.camera.near = 0.5;
    sun.shadow.camera.far = 28;
    sun.shadow.bias = -0.0004;
    sun.shadow.normalBias = 0.02;
    sun.shadow.radius = 4;
    this.scene.add(sun);
    this.sun = sun;

    const rim = new THREE.DirectionalLight(0xfff8f0, 0.7);
    rim.position.set(5, 6, -4);
    this.scene.add(rim);

    this.shadowTex = contactShadowTexture();
    this.buildTable();
    this.buildSlip();
    this.buildSheet();
    this.buildCandy();
    this.buildBox();
    this.buildTools();

    this.loadAssets().then(() => {
      this.ready = true;
      this.onReady();
      this.resize();
      this.renderer.setAnimationLoop(() => this.tick());
    }).catch((err) => {
      console.error(err);
      this.ready = true;
      this.onReady();
      this.resize();
      this.renderer.setAnimationLoop(() => this.tick());
    });

    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(this.container);
    this.resize();

    this.container.addEventListener("pointerdown", (e) => this.pointerDownEvent(e));
    this.container.addEventListener("pointermove", (e) => this.pointerMoveEvent(e));
    this.container.addEventListener("pointerup", (e) => this.pointerUpEvent(e));
    this.container.addEventListener("pointercancel", (e) => this.pointerUpEvent(e));
    this.container.addEventListener("pointerleave", (e) => {
      if (!this.pointerDown) this.container.dataset.over = "";
    });
  }

  async loadAssets() {
    const loader = new THREE.TextureLoader();
    const aniso = this.renderer.capabilities.getMaxAnisotropy();
    const load = async (url, srgb = true) => {
      const tex = await loader.loadAsync(url);
      tex.anisotropy = aniso;
      if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    };
    const [table, grain] = await Promise.all([
      load("assets/table.webp"),
      load("assets/paper-grain.webp", false),
    ]);
    table.wrapS = table.wrapT = THREE.ClampToEdgeWrapping;
    table.repeat.set(1, 1);
    table.center.set(0.5, 0.5);
    table.rotation = Math.PI / 2;
    this.textures.table = table;
    this.textures.grain = grain;
    this.tableMesh.material.map = table;
    this.tableMesh.material.needsUpdate = true;

    const entries = await Promise.all(PAPERS.map(async (p) => [p.key, await load(`assets/papers/${p.key}.webp`)]));
    for (const [key, tex] of entries) this.paperTextures[key] = tex;
    for (const p of PAPERS) this.backTextures[p.key] = this.makeBackTexture(p);

    this.sheetFrontMat.map = this.paperTextures[this.paperKey];
    this.sheetFrontMat.needsUpdate = true;
    this.candyMat.map = this.paperTextures[this.paperKey];
    this.candyMat.needsUpdate = true;
    this.lidTopMat.map = this.paperTextures[this.design?.lid || "bubblegum"];
    this.lidTopMat.needsUpdate = true;
    this.drawSlip(this.currentWish || "");
    this.updateLidTextures();
    if (this.state) this.setState(this.state);
  }

  makeBackTexture(paper) {
    const c = makeCanvas(512, 512);
    const ctx = c.getContext("2d");
    ctx.fillStyle = paper.back || "#fbf6ee";
    ctx.fillRect(0, 0, 512, 512);
    if (paper.print) {
      ctx.save();
      ctx.globalAlpha = 0.12;
      ctx.fillStyle = paper.card;
      for (let x = 0; x < 512; x += 64) ctx.fillRect(x, 0, 18, 512);
      ctx.restore();
    }
    const g = ctx.createLinearGradient(0, 0, 512, 512);
    g.addColorStop(0, "rgba(255,255,255,.28)");
    g.addColorStop(0.5, "rgba(120,90,60,.03)");
    g.addColorStop(1, "rgba(255,255,255,.12)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 512);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = this.renderer.capabilities.getMaxAnisotropy();
    return tex;
  }

  buildTable() {
    const geo = new THREE.PlaneGeometry(44, 44);
    const mat = new THREE.MeshStandardMaterial({ color: 0xf3e6d2, roughness: 0.97, metalness: 0 });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.y = -0.02;
    mesh.receiveShadow = true;
    this.scene.add(mesh);
    this.tableMesh = mesh;

    const wash = new THREE.Mesh(
      new THREE.PlaneGeometry(44, 44),
      new THREE.MeshBasicMaterial({ color: 0xfff4e4, transparent: true, opacity: 0.1, depthWrite: false })
    );
    wash.rotation.x = -Math.PI / 2;
    wash.position.y = -0.01;
    this.scene.add(wash);
  }

  addContactShadow(parent, w, h, opacity = 0.55) {
    const mat = new THREE.MeshBasicMaterial({
      map: this.shadowTex,
      transparent: true,
      opacity,
      depthWrite: false,
      color: 0x2d1c10,
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.y = 0.002 - parent.position.y;
    mesh.renderOrder = 1;
    parent.add(mesh);
    return mesh;
  }

  buildSlip() {
    this.slip = new THREE.Group();
    this.slip.position.set(0, 0.02, -0.22);
    this.scene.add(this.slip);

    this.slipCanvas = makeCanvas(1200, 740);
    this.slipTex = new THREE.CanvasTexture(this.slipCanvas);
    this.slipTex.colorSpace = THREE.SRGBColorSpace;
    this.slipTex.anisotropy = this.renderer.capabilities.getMaxAnisotropy();
    const mat = new THREE.MeshStandardMaterial({ map: this.slipTex, roughness: 0.97, metalness: 0, side: THREE.DoubleSide });
    const geo = new THREE.PlaneGeometry(4.7, 2.9, 48, 30);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.receiveShadow = true;
    mesh.castShadow = true;
    this.slip.add(mesh);
    this.slipMesh = mesh;

    // a tiny lift at the corners, like a real slip
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const edge = Math.max(Math.abs(x) / 2.35, Math.abs(y) / 1.45);
      pos.setZ(i, Math.pow(edge, 6) * 0.035);
    }
    geo.computeVertexNormals();
    geo.userData.base = Float32Array.from(geo.attributes.position.array);

    this.addContactShadow(this.slip, 5.7, 3.7, 0.5);
    this.slipShadow = this.slip.children[this.slip.children.length - 1];
    this.drawSlip("");
  }

  drawSlip(wish) {
    const c = this.slipCanvas;
    if (!c) return;
    const ctx = c.getContext("2d");
    const W = c.width;
    const H = c.height;
    ctx.clearRect(0, 0, W, H);
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, "#fffdf8");
    g.addColorStop(0.55, "#fdfaf2");
    g.addColorStop(1, "#f8f2e7");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    if (this.textures.grain?.image) {
      ctx.save();
      ctx.globalAlpha = 0.12;
      ctx.globalCompositeOperation = "multiply";
      ctx.drawImage(this.textures.grain.image, 0, 0, W, H);
      ctx.restore();
    }
    ctx.save();
    ctx.strokeStyle = "rgba(120,100,70,.06)";
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, W - 2, H - 2);
    ctx.restore();

    const text = (wish || "").trim();
    const placeholder = "你的愿望写在这里";
    const content = text || placeholder;
    const lines = content.split("\n");
    let fontSize = 120;
    if (content.length > 12) fontSize = 100;
    if (content.length > 24) fontSize = 82;
    if (content.length > 44) fontSize = 64;
    if (content.length > 80) fontSize = 52;
    const font = `400 ${fontSize}px "Ma Shan Zheng", "KaiTi", "STKaiti", cursive`;
    ctx.font = font;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const maxW = W * 0.84;
    const wrapped = [];
    for (const line of lines) {
      if (!line) { wrapped.push(""); continue; }
      let current = "";
      for (const ch of Array.from(line)) {
        const test = current + ch;
        if (ctx.measureText(test).width > maxW && current) {
          wrapped.push(current);
          current = ch;
        } else {
          current = test;
        }
      }
      if (current) wrapped.push(current);
    }
    const shown = wrapped.slice(0, 5);
    const lineH = fontSize * 1.32;
    const totalH = lineH * shown.length;
    let y = H / 2 - totalH / 2 + lineH / 2;
    ctx.fillStyle = text ? "rgba(63,58,53,.92)" : "rgba(86,76,64,.32)";
    for (const line of shown) {
      ctx.fillText(line, W / 2, y);
      y += lineH;
    }
    this.slipTex.needsUpdate = true;
  }

  updateSlipRoll(p) {
    const geo = this.slipMesh?.geometry;
    const base = geo?.userData.base;
    if (!base) return;
    const pos = geo.attributes.position;
    const H = 2.9;
    const R = 0.24;
    const L = p * H;
    for (let i = 0, j = 0; i < pos.count; i++, j += 3) {
      const x = base[j];
      const y = base[j + 1];
      const bz = base[j + 2];
      const d = H / 2 - y; // 0 at the far edge
      let yy = y;
      let zz = bz;
      if (p > 0.001 && d < L) {
        const theta = (L - d) / R;
        const rr = R + Math.floor(theta / (Math.PI * 2)) * 0.016;
        const y0 = H / 2 - L;
        yy = y0 + rr * Math.sin(theta);
        zz = rr * (1 - Math.cos(theta));
      }
      pos.setXYZ(i, x, yy, zz);
    }
    pos.needsUpdate = true;
    geo.computeVertexNormals();
    if (this.slipShadow) {
      this.slipShadow.material.opacity = 0.5 * (1 - smoothstep(0.1, 0.9, p) * 0.8);
      this.slipShadow.scale.x = 1 - p * 0.35;
      this.slipShadow.position.z = p * 0.75;
    }
    this._slipP = p;
  }

  updateSheetRoll(p) {
    const geo = this.sheetMesh?.geometry;
    const base = geo?.userData.base;
    if (!base) return;
    const pos = geo.attributes.position;
    const H = 3.4;
    const R = 0.62;
    const BODY = 5.35 * 0.315;
    const END = 5.35 / 2 - BODY;
    const L = p * H;
    for (let i = 0, j = 0; i < pos.count; i++, j += 3) {
      const x = base[j];
      const y = base[j + 1];
      const bz = base[j + 2];
      const d = H / 2 - y; // 0 at the far edge
      let yy = y;
      let zz = bz;
      if (p > 0.001 && d < L) {
        const t = clamp((Math.abs(x) - BODY) / END, 0, 1);
        const flare = 1 + 0.5 * Math.pow(t, 1.55);
        const radius = R * flare;
        const theta = (L - d) / radius;
        const rr = radius + Math.floor(theta / TAU) * 0.008;
        const yc = H / 2 - L;
        yy = yc + rr * Math.sin(theta);
        zz = rr * (1 - Math.cos(theta));
      }
      pos.setXYZ(i, x, yy, zz);
    }
    pos.needsUpdate = true;
    geo.computeVertexNormals();

    const shadow = this.sheetShadow;
    if (shadow) {
      shadow.material.opacity = 0.5 * (1 - smoothstep(0.15, 0.85, p) * 0.7);
      shadow.position.z = p * 0.55;
    }
    this._sheetP = p;
  }

  buildSheet() {
    this.sheet = new THREE.Group();
    this.sheet.position.set(0, 0.025, 0.1);
    this.scene.add(this.sheet);

    this.sheetFrontMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.94,
      metalness: 0,
      side: THREE.DoubleSide,
    });
    this.sheetMesh = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 3.4, 44, 44), this.sheetFrontMat);
    this.sheetMesh.rotation.x = -Math.PI / 2;
    this.sheetMesh.receiveShadow = true;
    this.sheetMesh.castShadow = true;
    this.sheet.add(this.sheetMesh);

    const geo = this.sheetMesh.geometry;
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i) / 2.8;
      const y = pos.getY(i) / 1.7;
      pos.setZ(i, (Math.pow(Math.abs(x), 5) * 0.05 + Math.pow(Math.abs(y), 5) * 0.04));
    }
    geo.computeVertexNormals();
    geo.userData.base = Float32Array.from(geo.attributes.position.array);

    this.addContactShadow(this.sheet, 6.6, 4.2, 0.5);
    this.sheetShadow = this.sheet.children[this.sheet.children.length - 1];
    this.glueMark = new THREE.Mesh(
      new THREE.PlaneGeometry(4.9, 0.36),
      new THREE.MeshBasicMaterial({ color: 0x8fd2ee, transparent: true, opacity: 0.82, depthWrite: false })
    );
    this.glueMark.rotation.x = -Math.PI / 2;
    this.glueMark.position.set(-2.45, 0.08, 1.5);
    this.glueMark.renderOrder = 2;
    this.glueMark.scale.x = 0.001;
    this.glueMark.visible = false;
    this.sheet.add(this.glueMark);
    this.sheet.scale.set(0.001, 0.001, 0.001);
    this.sheet.visible = false;
  }

  buildCandy() {
    this.candy = new THREE.Group();
    this.candy.position.set(0, 0.66, 0.2);
    this.scene.add(this.candy);
    this.candyMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.92,
      metalness: 0,
      side: THREE.DoubleSide,
    });
    this.candyMesh = new THREE.Mesh(new THREE.BufferGeometry(), this.candyMat);
    this.candyMesh.castShadow = true;
    this.candyMesh.receiveShadow = true;
    this.candy.add(this.candyMesh);

    this.stickerCanvas = makeCanvas(256, 256);
    this.stickerTex = new THREE.CanvasTexture(this.stickerCanvas);
    this.stickerTex.colorSpace = THREE.SRGBColorSpace;
    const stickerMat = new THREE.MeshBasicMaterial({ map: this.stickerTex, transparent: true, depthWrite: false, side: THREE.DoubleSide });
    this.stickerPlane = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 1.25), stickerMat);
    this.stickerPlane.position.set(0, 0.55, 0.68);
    this.stickerPlane.renderOrder = 3;
    this.candy.add(this.stickerPlane);
    this.stickerPlane.visible = false;

    this.addContactShadow(this.candy, 6.6, 1.9, 0.45);
    this.candy.scale.set(0.001, 0.001, 0.001);
    this.candy.visible = false;
    this.rebuildCandy();
    this.setCandySticker("heart");
  }

  candyGeometry({ pinch = 1, crimp = 0, cut = 0, L = 5.35, R = 0.62 } = {}) {
    const rings = 96;
    const seg = 72;
    const HL = L / 2;
    const body = L * 0.315;
    const end = HL - body;
    const positions = [];
    const uvs = [];
    const indices = [];
    for (let i = 0; i <= rings; i++) {
      const x0 = -HL + (L * i) / rings;
      const ax = Math.abs(x0);
      let t = ax <= body ? 0 : (ax - body) / end;
      t = clamp(t, 0, 1);
      const flare = 1 + 0.5 * Math.pow(t, 1.55);
      const pinchT = smoothstep(0.02, 1, t);
      let ry = R * flare * (1 - 0.952 * pinch * Math.pow(pinchT, 0.85));
      let rz = R * flare;
      for (let j = 0; j <= seg; j++) {
        const a = (j / seg) * TAU;
        let x = x0;
        let yy = ry * Math.cos(a);
        let zz = rz * Math.sin(a);
        if (crimp > 0 && t > 0.12) {
          const w = Math.sin(a * 22) * 0.028 * crimp * Math.pow(t, 1.2);
          x += w;
          yy += Math.cos(a * 22) * 0.011 * crimp * t;
        }
        if (cut > 0 && t > 0.34) {
          const q = Math.pow((t - 0.34) / 0.66, 2);
          x -= Math.sign(x0) * 0.23 * cut * q;
          if (t > 0.8) {
            const tri = Math.abs(((a * 15) / Math.PI) % 2 - 1);
            x += Math.sign(x0) * 0.1 * cut * tri * smoothstep(0.8, 1, t);
          }
        }
        positions.push(x, yy, zz);
        uvs.push((x0 + HL) / L, j / seg);
      }
    }
    for (let i = 0; i < rings; i++) {
      for (let j = 0; j < seg; j++) {
        const a = i * (seg + 1) + j;
        const b = a + seg + 1;
        indices.push(a, b, a + 1, b, b + 1, a + 1);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }

  rebuildCandy() {
    const p = this.candyParams;
    const sig = [p.pinch.toFixed(3), p.crimp.toFixed(3), p.cut.toFixed(3)].join("|");
    if (sig === this.lastGeo) return;
    this.lastGeo = sig;
    const old = this.candyMesh.geometry;
    this.candyMesh.geometry = this.candyGeometry({ pinch: p.pinch, crimp: p.crimp, cut: p.cut });
    if (old && old.dispose) old.dispose();
  }

  setCandySticker(key) {
    this.stickerKey = key;
    const ctx = this.stickerCanvas.getContext("2d");
    ctx.clearRect(0, 0, 256, 256);
    if (key !== "none") {
      const tmp = stickerCanvas(key, 256);
      ctx.drawImage(tmp, 0, 0);
    }
    this.stickerTex.needsUpdate = true;
    this.stickerPlane.visible = key !== "none" && this.candyParams.sticker > 0.02;
    this.stickerPlane.scale.setScalar(Math.max(0.001, this.candyParams.sticker));
  }

  buildBox() {
    this.box = new THREE.Group();
    this.box.position.set(3.0, 0, -2.85);
    this.scene.add(this.box);
    this.S = 1.9;
    this.H = 0.52;
    this.TH = 0.06;

    this.pinkMat = new THREE.MeshStandardMaterial({ color: 0xfb76a3, roughness: 0.88, metalness: 0 });
    this.whiteMat = new THREE.MeshStandardMaterial({ color: 0xfdfaf3, roughness: 0.96, metalness: 0 });
    this.innerMat = new THREE.MeshStandardMaterial({ color: 0xfffcf5, roughness: 0.98, metalness: 0 });

    const S = this.S;
    const H = this.H;
    const TH = this.TH;

    const bottom = new THREE.Mesh(new THREE.BoxGeometry(S, TH, S), this.pinkMat);
    bottom.position.y = TH / 2;
    bottom.castShadow = true;
    bottom.receiveShadow = true;
    this.box.add(bottom);

    const wall = (w, h, d, x, y, z) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), this.pinkMat);
      m.position.set(x, y, z);
      m.castShadow = true;
      m.receiveShadow = true;
      this.box.add(m);
      return m;
    };
    wall(S, H, TH, 0, H / 2, -S / 2 + TH / 2);
    wall(S, H, TH, 0, H / 2, S / 2 - TH / 2);
    wall(TH, H, S, -S / 2 + TH / 2, H / 2, 0);
    wall(TH, H, S, S / 2 - TH / 2, H / 2, 0);

    const inner = (w, h, x, y, z, ry) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), this.innerMat);
      m.position.set(x, y, z);
      m.rotation.y = ry;
      m.receiveShadow = true;
      this.box.add(m);
      return m;
    };
    inner(S - TH * 2, H - 0.06, 0, H / 2, -S / 2 + TH + 0.002, 0);
    inner(S - TH * 2, H - 0.06, 0, H / 2, S / 2 - TH - 0.002, Math.PI);
    inner(S - TH * 2, H - 0.06, -S / 2 + TH + 0.002, H / 2, 0, Math.PI / 2);
    inner(S - TH * 2, H - 0.06, S / 2 - TH - 0.002, H / 2, 0, -Math.PI / 2);
    const innerBottom = new THREE.Mesh(new THREE.PlaneGeometry(S - TH * 2, S - TH * 2), this.innerMat);
    innerBottom.rotation.x = -Math.PI / 2;
    innerBottom.position.y = TH + 0.004;
    innerBottom.receiveShadow = true;
    this.box.add(innerBottom);

    // paper shreds
    this.shredGroup = new THREE.Group();
    this.shredGroup.position.y = this.H * 0.55;
    this.box.add(this.shredGroup);
    this.shredTex = new THREE.CanvasTexture(makeCanvas(16, 16));
    this.shredTex.colorSpace = THREE.SRGBColorSpace;
    const shredMat = new THREE.MeshStandardMaterial({
      map: this.shredTex,
      transparent: true,
      alphaTest: 0.05,
      roughness: 0.9,
      metalness: 0,
      depthWrite: false,
    });
    this.shredPlane = new THREE.Mesh(new THREE.PlaneGeometry(S - 0.22, S - 0.22), shredMat);
    this.shredPlane.rotation.x = -Math.PI / 2;
    this.shredPlane.position.y = 0.01;
    this.shredGroup.add(this.shredPlane);
    this.shred3D = new THREE.Group();
    this.shredGroup.add(this.shred3D);
    this.buildShreds("rainbow");

    // lid
    this.lid = new THREE.Group();
    this.box.add(this.lid);
    this.lidBoard = new THREE.Mesh(new THREE.BoxGeometry(S + 0.14, 0.09, S + 0.14), [
      this.pinkMat, this.pinkMat, this.pinkMat, this.pinkMat, this.pinkMat, this.pinkMat,
    ]);
    this.lidBoard.castShadow = true;
    this.lidBoard.receiveShadow = true;
    this.lid.add(this.lidBoard);
    this.lidTopMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.88, metalness: 0 });
    this.lidBottomMat = new THREE.MeshStandardMaterial({ color: 0xfffcf5, roughness: 0.96, metalness: 0 });
    this.lidBoard.material[2] = this.lidTopMat;
    this.lidBoard.material[3] = this.lidBottomMat;

    // white inner liner, slightly inset, with a coloured border drawn into the texture
    this.lidInnerTex = new THREE.CanvasTexture(makeCanvas(512, 512));
    this.lidInnerTex.colorSpace = THREE.SRGBColorSpace;
    this.lidBottomMat.map = this.lidInnerTex;
    this.lidBottomMat.needsUpdate = true;

    this.ribbonGroup = new THREE.Group();
    this.lid.add(this.ribbonGroup);
    this.buildRibbon();

    this.addContactShadow(this.box, 3.2, 3.1, 0.55);

    this.miniCandies = [];
    this.miniStickerTex = {};
    for (let i = 0; i < 12; i++) {
      const g = new THREE.Group();
      const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.92, metalness: 0, side: THREE.DoubleSide });
      const mesh = new THREE.Mesh(this.candyGeometry({ pinch: 1, crimp: 1, cut: 1, L: 1.28, R: 0.15 }), mat);
      mesh.castShadow = false;
      g.add(mesh);
      const st = new THREE.Mesh(
        new THREE.PlaneGeometry(0.3, 0.3),
        new THREE.MeshBasicMaterial({ map: this.stickerTex, transparent: true, depthWrite: false })
      );
      st.position.set(0, 0.14, 0.16);
      g.add(st);
      g.userData = { candyIndex: i, mesh, sticker: st, material: mat };
      g.userData.stickerKey = "";
      g.visible = false;
      g.position.y = 0.68;
      this.box.add(g);
      this.miniCandies.push(g);
    }

    this.updateLidTextures();
  }

  buildRibbon() {
    while (this.ribbonGroup.children.length) {
      const c = this.ribbonGroup.children.pop();
      c.geometry?.dispose?.();
    }
    const rib = this.design ? ribbonOf(this.design.ribbon) : ribbonOf("cream");
    const mat = satinMaterial(rib.color, rib.dark);
    this.ribbonMat = mat;
    const S = this.S;
    if (rib.kind === "none") {
      this.ribbonGroup.visible = false;
      return;
    }
    this.ribbonGroup.visible = true;

    // the bow sits toward the top-left so it leaves the lid photo readable
    const bx = -S * 0.26;
    const bz = -S * 0.26;

    const strip1 = new THREE.Mesh(new THREE.BoxGeometry(S + 0.42, 0.018, 0.075), mat);
    strip1.position.set(0, 0.06, bz);
    strip1.castShadow = true;
    this.ribbonGroup.add(strip1);
    const strip2 = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.018, S + 0.42), mat);
    strip2.position.set(bx, 0.061, 0);
    strip2.castShadow = true;
    this.ribbonGroup.add(strip2);

    // bow loops
    const bow = new THREE.Group();
    bow.position.set(bx, 0, bz);
    this.ribbonGroup.add(bow);
    const loop = (sign) => {
      const pts = [
        new THREE.Vector3(0, 0.06, 0),
        new THREE.Vector3(sign * 0.3, 0.17, 0.08),
        new THREE.Vector3(sign * 0.49, 0.24, 0.02),
        new THREE.Vector3(sign * 0.37, 0.09, -0.06),
        new THREE.Vector3(0, 0.06, 0),
      ];
      const curve = new THREE.CatmullRomCurve3(pts);
      const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 28, 0.022, 8, false), mat);
      tube.castShadow = true;
      bow.add(tube);
    };
    loop(1);
    loop(-1);
    const knot = new THREE.Mesh(new THREE.SphereGeometry(0.058, 20, 16), mat);
    knot.position.set(0, 0.075, 0);
    knot.scale.set(1, 0.68, 0.82);
    knot.castShadow = true;
    bow.add(knot);

    // tails lying on the lid
    for (const sign of [-1, 1]) {
      const tail = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.012, 0.56), mat);
      tail.position.set(sign * 0.16, 0.045, 0.32);
      tail.rotation.y = sign * 0.32;
      tail.rotation.z = sign * 0.04;
      bow.add(tail);
    }

    // tag
    this.tagCanvas = makeCanvas(512, 340);
    this.tagTex = new THREE.CanvasTexture(this.tagCanvas);
    this.tagTex.colorSpace = THREE.SRGBColorSpace;
    this.tagMat = new THREE.MeshStandardMaterial({ map: this.tagTex, roughness: 0.94, metalness: 0, transparent: true });
    const tag = new THREE.Mesh(new THREE.PlaneGeometry(0.86, 0.57), this.tagMat);
    tag.position.set(0.86, 0.055, 0.42);
    tag.rotation.x = -Math.PI / 2;
    tag.rotation.z = -0.18;
    this.ribbonGroup.add(tag);
    this.tagMesh = tag;
    this.drawTag();

    // string from the bow to the tag
    const pts = [
      new THREE.Vector3(bx + 0.03, 0.05, bz + 0.05),
      new THREE.Vector3(-0.08, 0.04, 0.02),
      new THREE.Vector3(0.34, 0.04, 0.3),
      new THREE.Vector3(0.5, 0.04, 0.42),
    ];
    const string = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 20, 0.006, 5, false),
      new THREE.MeshStandardMaterial({ color: 0xd9cbb2, roughness: 0.9 })
    );
    this.ribbonGroup.add(string);
  }

  drawTag() {
    if (!this.tagCanvas) return;
    const c = this.tagCanvas;
    const ctx = c.getContext("2d");
    const W = c.width;
    const H = c.height;
    ctx.clearRect(0, 0, W, H);
    ctx.save();
    roundRect(ctx, 12, 12, W - 24, H - 24, 34);
    ctx.fillStyle = "#fbf1dc";
    ctx.shadowColor = "rgba(60,40,20,.25)";
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 8;
    ctx.fill();
    ctx.restore();
    ctx.save();
    roundRect(ctx, 12, 12, W - 24, H - 24, 34);
    ctx.strokeStyle = "rgba(120,90,55,.25)";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
    ctx.beginPath();
    ctx.arc(58, 54, 13, 0, TAU);
    ctx.fillStyle = "#f5e4c5";
    ctx.fill();
    ctx.strokeStyle = "rgba(120,90,55,.3)";
    ctx.lineWidth = 2;
    ctx.stroke();
    const to = this.design?.to?.trim();
    const from = this.design?.from?.trim();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#5b4c3b";
    ctx.font = '400 92px "Ma Shan Zheng", "KaiTi", cursive';
    ctx.fillText(to ? `给 ${to}` : "给你", W / 2 + 16, H / 2 - 12);
    if (from) {
      ctx.font = '400 42px "Ma Shan Zheng", "KaiTi", cursive';
      ctx.fillStyle = "rgba(91,76,59,.65)";
      ctx.fillText(`来自 ${from}`, W / 2 + 16, H / 2 + 68);
    }
    this.tagTex.needsUpdate = true;
  }

  updateLidTextures() {
    if (!this.design) return;
    const paper = paperOf(this.design.lid);
    const tex = this.paperTextures[paper.key];
    if (tex) {
      this.lidTopMat.map = tex;
      this.lidTopMat.color.set(0xffffff);
      this.lidTopMat.needsUpdate = true;
    }
    if (this.design.photo) {
      const img = new Image();
      img.onload = () => {
        const c = makeCanvas(1024, 1024);
        const ctx = c.getContext("2d");
        ctx.fillStyle = paper.base;
        ctx.fillRect(0, 0, 1024, 1024);
        const margin = 54;
        const size = 1024 - margin * 2;
        const scale = Math.max(size / img.width, size / img.height);
        const dw = img.width * scale;
        const dh = img.height * scale;
        ctx.save();
        ctx.shadowColor = "rgba(40,20,10,.28)";
        ctx.shadowBlur = 18;
        ctx.shadowOffsetY = 6;
        ctx.fillStyle = "#fff";
        ctx.fillRect(margin - 14, margin - 14, size + 28, size + 28);
        ctx.restore();
        ctx.save();
        ctx.filter = "contrast(1.1) saturate(1.08)";
        ctx.drawImage(img, margin + (size - dw) / 2, margin + (size - dh) / 2, dw, dh);
        ctx.restore();
        const t = new THREE.CanvasTexture(c);
        t.colorSpace = THREE.SRGBColorSpace;
        this.lidTopMat.map = t;
        // the lid faces the key light, so pull it back a touch to keep the photo readable
        this.lidTopMat.color.set(0xd8d8d8);
        this.lidTopMat.needsUpdate = true;
      };
      img.src = this.design.photo;
    }
    if (this.lidInnerTex) {
      const c = this.lidInnerTex.image;
      const ctx = c.getContext("2d");
      const W = c.width;
      const H = c.height;
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = paper.base;
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#fffdf8";
      ctx.fillRect(38, 38, W - 76, H - 76);
      if (this.textures.grain?.image) {
        ctx.save();
        ctx.globalAlpha = 0.1;
        ctx.globalCompositeOperation = "multiply";
        ctx.drawImage(this.textures.grain.image, 38, 38, W - 76, H - 76);
        ctx.restore();
      }
      this.lidInnerTex.needsUpdate = true;
    }
  }

  buildShreds(fillerKey) {
    const filler = fillerOf(fillerKey);
    const c = this.shredTex.image;
    const W = c.width = 1024;
    const H = c.height = 1024;
    const ctx = c.getContext("2d");
    ctx.clearRect(0, 0, W, H);
    const rand = shuffleSeeded(1337);
    ctx.lineCap = "round";
    for (let i = 0; i < 720; i++) {
      const x = rand() * W;
      const y = rand() * H;
      const len = 40 + rand() * 150;
      const a = rand() * TAU;
      const bend = (rand() - 0.5) * 1.2;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(a);
      ctx.beginPath();
      ctx.moveTo(-len / 2, 0);
      ctx.quadraticCurveTo(0, Math.sin(bend) * len * 0.5, len / 2, Math.cos(bend) * 8);
      ctx.strokeStyle = filler.colors[Math.floor(rand() * filler.colors.length)];
      ctx.globalAlpha = 0.72 + rand() * 0.28;
      ctx.lineWidth = 8 + rand() * 10;
      ctx.stroke();
      ctx.restore();
    }
    this.shredTex.needsUpdate = true;

    while (this.shred3D.children.length) {
      const ch = this.shred3D.children.pop();
      ch.geometry?.dispose?.();
      ch.material?.dispose?.();
    }
    const rnd = shuffleSeeded(4242);
    const S = this.S;
    for (let i = 0; i < 90; i++) {
      const pts = [];
      let x = (rnd() - 0.5) * (S - 0.5);
      let z = (rnd() - 0.5) * (S - 0.5);
      let y = 0.012 + rnd() * 0.08;
      for (let k = 0; k < 4; k++) {
        pts.push(new THREE.Vector3(x, y, z));
        x += (rnd() - 0.5) * 0.55;
        z += (rnd() - 0.5) * 0.55;
        y += (rnd() - 0.5) * 0.055;
        x = clamp(x, -S / 2 + 0.25, S / 2 - 0.25);
        z = clamp(z, -S / 2 + 0.25, S / 2 - 0.25);
      }
      const curve = new THREE.CatmullRomCurve3(pts);
      const geo = new THREE.TubeGeometry(curve, 14, 0.016 + rnd() * 0.012, 5, false);
      const mat = new THREE.MeshStandardMaterial({
        color: filler.colors[Math.floor(rnd() * filler.colors.length)],
        roughness: 0.9,
        metalness: 0,
      });
      const m = new THREE.Mesh(geo, mat);
      m.castShadow = false;
      m.receiveShadow = true;
      this.shred3D.add(m);
    }
  }

  buildTools() {
    // glue stick
    const glue = new THREE.Group();
    const bodyCanvas = makeCanvas(512, 256);
    const bctx = bodyCanvas.getContext("2d");
    bctx.fillStyle = "#f7f5ef";
    bctx.fillRect(0, 0, 512, 256);
    bctx.fillStyle = "#2f56c8";
    bctx.fillRect(0, 0, 512, 52);
    bctx.fillRect(0, 204, 512, 52);
    bctx.fillStyle = "#f4c933";
    bctx.fillRect(0, 52, 512, 18);
    bctx.fillRect(0, 186, 512, 18);
    bctx.font = "700 108px Arial";
    bctx.textAlign = "center";
    bctx.textBaseline = "middle";
    bctx.fillStyle = "#2246b8";
    bctx.fillText("glue", 256, 132);
    const bodyTex = new THREE.CanvasTexture(bodyCanvas);
    bodyTex.colorSpace = THREE.SRGBColorSpace;
    const body = new THREE.Mesh(
      new THREE.CylinderGeometry(0.23, 0.23, 1.25, 40, 1, true),
      new THREE.MeshStandardMaterial({ map: bodyTex, roughness: 0.45, metalness: 0 })
    );
    body.rotation.z = Math.PI / 2;
    glue.add(body);
    const cap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.245, 0.235, 0.36, 32),
      new THREE.MeshStandardMaterial({ color: 0x2b51c4, roughness: 0.42, metalness: 0 })
    );
    cap.rotation.z = Math.PI / 2;
    cap.position.x = 0.78;
    glue.add(cap);
    const end = new THREE.Mesh(
      new THREE.CylinderGeometry(0.235, 0.235, 0.12, 32),
      new THREE.MeshStandardMaterial({ color: 0xe9e4d8, roughness: 0.6 })
    );
    end.rotation.z = Math.PI / 2;
    end.position.x = -0.68;
    glue.add(end);
    glue.position.set(1.7, 0.26, 1.5);
    glue.rotation.y = -0.5;
    glue.rotation.z = 0.04;
    glue.userData.baseScale = 1.25;
    glue.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    this.scene.add(glue);
    this.tools.glue = glue;
    glue.visible = false;
    this.addContactShadow(glue, 1.9, 1.0, 0.4);

    // crimper
    const crimper = new THREE.Group();
    const pink = new THREE.MeshStandardMaterial({ color: 0xf08d86, roughness: 0.62, metalness: 0.02 });
    const metal = new THREE.MeshStandardMaterial({ color: 0xdfe3e6, roughness: 0.28, metalness: 0.75 });
    const bodyBox = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.34, 0.55), pink);
    bodyBox.position.y = 0.18;
    crimper.add(bodyBox);
    const grip = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.22, 0.38), pink);
    grip.position.set(0.2, 0.47, 0);
    crimper.add(grip);
    const roller = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.9, 32), metal);
    roller.rotation.x = Math.PI / 2;
    roller.position.y = 0.19;
    crimper.add(roller);
    for (let i = -6; i <= 6; i++) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.188, 0.014, 6, 24), metal);
      ring.position.set(0, 0.19, i * 0.065);
      crimper.add(ring);
    }
    crimper.position.set(3.45, 0.1, 2.0);
    crimper.rotation.y = -0.25;
    crimper.rotation.z = 0.03;
    crimper.userData.baseScale = 1.55;
    crimper.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    this.scene.add(crimper);
    this.tools.crimper = crimper;
    crimper.visible = false;
    this.addContactShadow(crimper, 1.8, 1.3, 0.38);

    // pinking shears
    const shears = new THREE.Group();
    const green = new THREE.MeshStandardMaterial({ color: 0x5fae3f, roughness: 0.45, metalness: 0.05 });
    const steel = new THREE.MeshStandardMaterial({ color: 0xa9d8d2, roughness: 0.35, metalness: 0.55 });
    const blade = (sign) => {
      const shape = new THREE.Shape();
      shape.moveTo(0, 0);
      shape.lineTo(0.1 * sign, 0.12);
      shape.lineTo(0.08 * sign, 1.65);
      shape.lineTo(0, 1.8);
      shape.lineTo(-0.04 * sign, 1.6);
      shape.closePath();
      const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.05, bevelEnabled: true, bevelSize: 0.01, bevelThickness: 0.01, bevelSegments: 2 });
      const m = new THREE.Mesh(geo, steel);
      m.rotation.x = -Math.PI / 2;
      m.rotation.z = sign * 0.09;
      return m;
    };
    const bladeA = blade(1);
    const bladeB = blade(-1);
    shears.add(bladeA);
    shears.add(bladeB);
    shears.userData.blades = [bladeA, bladeB];
    const handle = (sign) => {
      const m = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.055, 10, 32, Math.PI * 1.55), green);
      m.position.set(sign * 0.19, 0.05, -0.22);
      m.rotation.x = Math.PI / 2;
      m.rotation.z = sign * 0.5;
      return m;
    };
    shears.add(handle(1));
    shears.add(handle(-1));
    const pivot = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.09, 20), steel);
    pivot.position.set(0, 0.08, -0.05);
    shears.add(pivot);
    shears.position.set(3.4, 0.08, 2.0);
    shears.rotation.y = -0.45;
    shears.rotation.z = -0.15;
    shears.userData.baseScale = 1.25;
    shears.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    this.scene.add(shears);
    this.tools.shears = shears;
    shears.visible = false;
    this.addContactShadow(shears, 2.0, 1.6, 0.36);
  }

  resize() {
    const w = this.container.clientWidth || 1;
    const h = this.container.clientHeight || 1;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    // keep the table composition on narrow stages
    const aspect = w / h;
    this.camera.fov = aspect < 0.7 ? 46 : aspect < 1 ? 42 : 33;
    this.camera.updateProjectionMatrix();
    if (this.state) this.applyLayout();
  }

  screenToNdc(e) {
    const rect = this.container.getBoundingClientRect();
    return new THREE.Vector2(
      ((e.clientX - rect.left) / rect.width) * 2 - 1,
      -((e.clientY - rect.top) / rect.height) * 2 + 1
    );
  }

  pointerDownEvent(e) {
    if (!this.ready) return;
    this.pointerDown = true;
    this.downAt = { x: e.clientX, y: e.clientY, t: performance.now() };
    this.drag = { x: e.clientX, y: e.clientY, moved: 0 };
    this.container.dataset.over = "grabbing";
    this.onPointer({ type: "down", x: e.clientX, y: e.clientY, step: this.step, mode: this.mode });
  }

  pointerMoveEvent(e) {
    if (!this.ready) return;
    if (this.pointerDown && this.drag) {
      const dx = e.clientX - this.drag.x;
      const dy = e.clientY - this.drag.y;
      this.drag.x = e.clientX;
      this.drag.y = e.clientY;
      this.drag.moved += Math.hypot(dx, dy);
      this.onPointer({ type: "move", dx, dy, moved: this.drag.moved, x: e.clientX, y: e.clientY, step: this.step, mode: this.mode });
    } else {
      const hit = this.pick(e);
      this.container.dataset.over = hit ? (this.mode === "box" || this.mode === "lid" ? "pick" : "grab") : "";
    }
  }

  pointerUpEvent(e) {
    if (!this.ready) return;
    const wasDown = this.pointerDown;
    const moved = this.drag?.moved || 0;
    this.pointerDown = false;
    this.drag = null;
    this.container.dataset.over = "";
    if (!wasDown) return;
    this.onPointer({ type: "up", moved, x: e.clientX, y: e.clientY, step: this.step, mode: this.mode });
    if (moved < 8) {
      const hit = this.pick(e);
      if (hit) {
        if (hit.type === "candy") this.onCandyPick(hit.index);
        else if (hit.type === "lid") this.onLidPick();
      }
    }
  }

  pick(e) {
    const ray = new THREE.Raycaster();
    ray.setFromCamera(this.screenToNdc(e), this.camera);
    if (this.mode === "box") {
      const meshes = this.miniCandies.filter((g) => g.visible).map((g) => g.userData.mesh);
      const hits = ray.intersectObjects(meshes, false);
      if (hits.length) return { type: "candy", index: hits[0].object.parent.userData.candyIndex };
    }
    if (this.mode === "lid") {
      const hits = ray.intersectObject(this.lidBoard, false);
      if (hits.length) return { type: "lid" };
    }
    return null;
  }

  setDesign(design, { rebuild = false } = {}) {
    const prev = this._prevDesign || null;
    this.design = design;
    this._prevDesign = { ...design };
    if (!this.lidTopMat) return;
    if (!prev || prev.lid !== design.lid || prev.photo !== design.photo) this.updateLidTextures();
    if (!prev || prev.ribbon !== design.ribbon || rebuild) this.buildRibbon();
    if (!prev || prev.filler !== design.filler || rebuild) this.buildShreds(design.filler);
    this.drawTag();
    if (this.box) {
      const paper = paperOf(design.lid);
      const map = this.paperTextures[paper.key];
      this.pinkMat.color.set(map ? 0xffffff : paper.base);
      this.pinkMat.map = map || null;
      this.pinkMat.needsUpdate = true;
    }
  }

  setWish(wish) {
    this.currentWish = wish;
    this.drawSlip(wish);
    if (this.readSlipTex) this.drawReadSlip(wish);
  }

  registerPaper(key, dataURL) {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        const tex = new THREE.Texture(img);
        tex.needsUpdate = true;
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = this.renderer.capabilities.getMaxAnisotropy();
        this.paperTextures[key] = tex;
        this.backTextures[key] = this.makeBackTexture({ back: "#fbf6ee", print: false, card: "#e8e4da" });
        if (this.paperKey === key) {
          this.sheetFrontMat.map = tex;
          this.sheetFrontMat.needsUpdate = true;
          this.candyMat.map = tex;
          this.candyMat.needsUpdate = true;
        }
        resolve(tex);
      };
      img.onerror = () => resolve(null);
      img.src = dataURL;
    });
  }

  setState(state) {
    this.state = state;
    this.mode = state.mode || "craft";
    this.step = state.step || "write";
    this.progress = state.progress || 0;
    this.activeIndex = state.activeIndex || 0;
    this.doneCandies = state.doneCandies || [];
    const candy = state.candy || { paper: this.paperKey, sticker: this.stickerKey, wish: "" };
    if (candy.paper !== this.paperKey) {
      this.paperKey = candy.paper;
      const tex = this.paperTextures[this.paperKey];
      if (tex) {
        this.sheetFrontMat.map = tex;
        this.sheetFrontMat.needsUpdate = true;
        this.candyMat.map = tex;
        this.candyMat.needsUpdate = true;
      }
    }
    if (candy.sticker !== this.stickerKey) this.setCandySticker(candy.sticker);
    if (candy.wish !== this.currentWish) this.setWish(candy.wish || "");
    if (state.design && state.design !== this.design) this.setDesign(state.design);
    this.applyLayout();
  }

  applyLayout() {
    const idx = stepIndex(this.step);
    const paperIdx = stepIndex("paper");
    const rollIdx = stepIndex("roll");
    const pinchIdx = stepIndex("pinch");
    const crimpIdx = stepIndex("crimp");
    const cutIdx = stepIndex("cut");
    const stickerIdx = stepIndex("sticker");
    const boxIdx = stepIndex("box");
    const isCraft = this.mode === "craft";
    const isBox = this.mode === "box" || this.mode === "lid";
    const progress = this.progress;

    if (this.step !== this._animStep) {
      this._animStep = this.step;
      this.animProgress = 0;
    }

    // box
    let boxPos = new THREE.Vector3(3.45, 0, -3.35);
    let boxScale = 1.45;
    if (isCraft && idx >= paperIdx) {
      boxPos.set(4.15, 0, -3.0);
      boxScale = 1.5;
    }
    if (isBox) {
      boxPos.set(0, 0, 0.2);
      boxScale = 2.25;
    }
    this.layout.box = { pos: boxPos, scale: boxScale };

    // slip
    const slipVisible = isCraft && idx <= stepIndex("slip");
    const slipScale = slipVisible ? 1 : 0.001;
    this.layout.slip = {
      scale: slipScale,
      pos: new THREE.Vector3(0, 0.02, -0.22),
    };

    // sheet
    let sheetScale = 0.001;
    let sheetPos = new THREE.Vector3(0, 0.025, 0.1);
    let sheetY = 1;
    if (isCraft && idx >= paperIdx && idx <= rollIdx) {
      sheetScale = 1;
    }
    this.layout.sheet = { scale: sheetScale, yScale: sheetY, pos: sheetPos };

    // candy
    let candyScale = 0.001;
    if (isCraft && idx >= pinchIdx && idx <= boxIdx) candyScale = 1;
    if (isCraft && idx === rollIdx) candyScale = smoothstep(0.88, 0.99, progress);
    if (isBox) candyScale = 0.001;
    const candyY = isCraft && idx === rollIdx ? 0.645 : 0.52;
    const candyZ = isCraft && idx === rollIdx ? 1.8 : 0.15;
    this.layout.candy = { scale: candyScale, pos: new THREE.Vector3(0, candyY, candyZ) };

    // params
    let pinch = 0;
    let crimp = 0;
    let cut = 0;
    let sticker = 0;
    if (idx > pinchIdx || idx === boxIdx) pinch = 1;
    if (idx === pinchIdx) pinch = progress;
    if (idx > crimpIdx || idx === boxIdx) crimp = 1;
    if (idx === crimpIdx) crimp = progress;
    if (idx > cutIdx || idx === boxIdx) cut = 1;
    if (idx === cutIdx) cut = progress;
    if (idx > stickerIdx || idx === boxIdx) sticker = 1;
    if (idx === stickerIdx) sticker = this.progress;
    if (idx < pinchIdx) { pinch = 0; crimp = 0; cut = 0; sticker = 0; }
    if (idx < crimpIdx) crimp = 0;
    if (idx < cutIdx) cut = 0;
    if (idx < stickerIdx) sticker = 0;
    this.targetParams = { pinch, crimp, cut, sticker, roll: idx === rollIdx ? progress : 1 };

    // lid open or closed
    this.lidTarget.open = !(this.mode === "lid");
    if (this.mode === "box") this.lidTarget.open = true;

    // tools
    this.layout.glue = { show: isCraft && idx === stepIndex("glue") };
    this.layout.crimper = { show: isCraft && idx === stepIndex("crimp") };
    this.layout.shears = { show: isCraft && idx === stepIndex("cut") };

    // sheet flip
    this.sheetFlip = isCraft && idx === stepIndex("glue") ? 1 : 0;

    // mini candies
    this.layout.mini = this.mode === "box";
  }

  updateMiniCandies() {
    const list = (this.doneCandies || []).filter((c) => c.step === "done" || c.done);
    for (let i = 0; i < this.miniCandies.length; i++) {
      const g = this.miniCandies[i];
      const c = list[i];
      if (!c || !this.layout.mini) {
        g.visible = false;
        continue;
      }
      g.visible = true;
      const cols = list.length <= 4 ? 2 : 3;
      const rows = Math.ceil(list.length / cols);
      const col = i % cols;
      const row = Math.floor(i / cols);
      const x = (col - (cols - 1) / 2) * (this.S * 0.42);
      const z = (row - (rows - 1) / 2) * (this.S * 0.34);
      g.position.set(x, this.H * 0.84 + (i % 3) * 0.015, z);
      g.rotation.set(0, (i * 2.399) % TAU, 0.02);
      if (g.userData.material.map !== this.paperTextures[c.paper]) {
        g.userData.material.map = this.paperTextures[c.paper] || null;
        g.userData.material.needsUpdate = true;
      }
      const sc = list.length > 8 ? 0.82 : 1;
      g.scale.setScalar(sc);
      g.userData.sticker.visible = c.sticker !== "none";
      if (c.sticker !== "none" && g.userData.stickerKey !== c.sticker) {
        let tex = this.miniStickerTex[c.sticker];
        if (!tex) {
          tex = new THREE.CanvasTexture(stickerCanvas(c.sticker, 128));
          tex.colorSpace = THREE.SRGBColorSpace;
          this.miniStickerTex[c.sticker] = tex;
        }
        g.userData.stickerKey = c.sticker;
        g.userData.sticker.material.map = tex;
        g.userData.sticker.material.needsUpdate = true;
      }
    }
  }

  tick() {
    const now = performance.now();
    const dt = Math.min(0.05, (now - this.last) / 1000);
    this.last = now;
    this.t += dt;
    if (!this.ready) return;

    this.animProgress = clamp(damp(this.animProgress, this.progress, 10, dt), 0, 1);
    const ap = this.animProgress;

    const lerp3 = (obj, target) => {
      obj.position.x = damp(obj.position.x, target.x, 9, dt);
      obj.position.y = damp(obj.position.y, target.y, 9, dt);
      obj.position.z = damp(obj.position.z, target.z, 9, dt);
    };
    const lerpS = (obj, s) => {
      const v = damp(obj.scale.x, s, 9, dt);
      obj.scale.setScalar(Math.max(0.0001, v));
    };

    if (this.layout.slip) {
      lerpS(this.slip, this.layout.slip.scale);
      lerp3(this.slip, this.layout.slip.pos);
      const onSlip = this.step === "slip";
      if (onSlip) this.updateSlipRoll(ap);
      else if (this._slipP > 0) this.updateSlipRoll(0);
      this.slip.visible = this.slip.scale.x > 0.01 && (this.step === "write" || onSlip);
    }
    if (this.layout.sheet) {
      const s = this.layout.sheet.scale;
      this.sheet.scale.x = damp(this.sheet.scale.x, s, 9, dt);
      this.sheet.scale.z = damp(this.sheet.scale.z, s * this.layout.sheet.yScale, 10, dt);
      this.sheet.scale.y = 1;
      lerp3(this.sheet, this.layout.sheet.pos);
      const onRoll = this.step === "roll";
      if (onRoll) this.updateSheetRoll(ap);
      else if (this._sheetP > 0) this.updateSheetRoll(0);
      let showSheet = this.sheet.scale.x > 0.01;
      if (onRoll) {
        const reveal = smoothstep(0.86, 0.985, ap);
        this.layout.candy.scale = reveal;
        if (reveal > 0.985) showSheet = false;
      }
      this.sheet.visible = showSheet;
      const targetMap = this.sheetFlip ? this.backTextures[this.paperKey] : this.paperTextures[this.paperKey];
      if (targetMap && this.sheetFrontMat.map !== targetMap) {
        this.sheetFrontMat.map = targetMap;
        this.sheetFrontMat.needsUpdate = true;
      }
    }
    if (this.layout.candy) {
      lerpS(this.candy, this.layout.candy.scale);
      lerp3(this.candy, this.layout.candy.pos);
      this.candy.visible = this.candy.scale.x > 0.01;
    }
    if (this.layout.box) {
      lerpS(this.box, this.layout.box.scale);
      lerp3(this.box, this.layout.box.pos);
    }

    // candy params
    const tp = this.targetParams;
    let changed = false;
    for (const key of ["pinch", "crimp", "cut", "sticker"]) {
      const v = damp(this.candyParams[key], tp[key], 7, dt);
      if (Math.abs(v - this.candyParams[key]) > 0.0005) changed = true;
      this.candyParams[key] = v;
    }
    if (changed) {
      this.rebuildCandy();
      this.stickerPlane.scale.setScalar(Math.max(0.001, this.candyParams.sticker));
      this.stickerPlane.visible = this.stickerKey !== "none" && this.candyParams.sticker > 0.02;
    }

    // lid
    const open = this.lidTarget.open;
    const lidPos = open ? { x: 0, y: 0.08, z: -1.5, rx: 1.52 } : { x: 0, y: this.H + 0.038, z: 0, rx: 0 };
    this.lid.position.x = damp(this.lid.position.x, lidPos.x, 6, dt);
    this.lid.position.y = damp(this.lid.position.y, lidPos.y, 6, dt);
    this.lid.position.z = damp(this.lid.position.z, lidPos.z, 6, dt);
    this.lid.rotation.x = damp(this.lid.rotation.x, lidPos.rx, 6, dt);
    this.ribbonGroup.visible = !open && this.design?.ribbon !== "none";
    if (this.ribbonGroup.visible) {
      this.ribbonGroup.position.y = damp(this.ribbonGroup.position.y, 0, 6, dt);
    }

    // tools
    for (const key of ["glue", "crimper", "shears"]) {
      const g = this.tools[key];
      const show = this.layout[key]?.show;
      if (!g) continue;
      const base = g.userData.baseScale || 1;
      const target = show ? base : 0.001;
      const v = damp(g.scale.x, target, 8, dt);
      g.scale.setScalar(Math.max(0.0001, v));
      g.visible = v > 0.01;
    }

    const glue = this.tools.glue;
    if (glue && this.step === "glue") {
      const gp = ap;
      glue.position.set(-2.3 + 4.6 * gp, 0.29 + Math.sin(gp * 16) * 0.012, 1.5 + Math.sin(gp * 7) * 0.04);
      glue.rotation.set(-0.03, -0.18, 0.04 + Math.sin(gp * 10) * 0.025);
    }

    const crimper = this.tools.crimper;
    if (crimper && this.step === "crimp") {
      const cp = ap;
      let x = -2.12;
      let press = 0;
      if (cp < 0.16) {
        const u = smoothstep(0, 0.16, cp);
        x = 3.2 - 5.32 * u;
      } else if (cp < 0.5) {
        const u = (cp - 0.16) / 0.34;
        press = (0.5 + 0.5 * Math.cos(u * TAU * 2)) * smoothstep(0, 0.1, u);
      } else if (cp < 0.64) {
        const u = smoothstep(0.5, 0.64, cp);
        x = -2.12 + 4.24 * u;
      } else {
        x = 2.12;
        const u = (cp - 0.64) / 0.36;
        press = (0.5 + 0.5 * Math.cos(u * TAU * 2)) * smoothstep(0, 0.1, u);
      }
      crimper.position.set(x, 0.83 - 0.2 * press, 0.15);
      crimper.rotation.set(0, 0, 0.03 + Math.sin(cp * 24) * 0.04 * press);
    }

    const shears = this.tools.shears;
    if (shears && this.step === "cut") {
      const sp = ap;
      const snip = 0.5 + 0.5 * Math.sin(this.t * 17);
      const blades = shears.userData.blades;
      if (blades) {
        blades[0].rotation.z = 0.05 + snip * 0.2;
        blades[1].rotation.z = -0.05 - snip * 0.2;
      }
      const move = smoothstep(0.44, 0.56, sp);
      shears.position.set(-2.25 + 4.5 * move, 1.12 - snip * 0.05, 2.02);
      shears.rotation.set(-0.3, -0.08, -0.05 + Math.sin(sp * 11) * 0.03);
    }

    this.updateMiniCandies();

    if (this.glueMark) {
      const gp = this.step === "glue" ? ap : 0;
      this.glueMark.visible = gp > 0.01;
      this.glueMark.scale.x = Math.max(0.001, gp);
      this.glueMark.position.x = -2.45 + 2.45 * gp;
    }

    // subtle idle motion for the candy
    if (this.candy.visible) {
      this.candy.rotation.z = Math.sin(this.t * 0.8) * 0.004;
    }

    this.renderer.render(this.scene, this.camera);
  }
}
