import * as THREE from "../assets/vendor/three.module.min.js?v=20261213a";
import { PAPERS, LID_PAPERS, paperOf, stickerOf, fillerOf, ribbonOf, STEPS, stepIndex, FILLERS } from "./data.js?v=20261213a";
import { stickerCanvas } from "./stickers.js?v=20261213a";

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
const damp = (current, target, lambda, dt) => current + (target - current) * (1 - Math.exp(-lambda * dt));
const easeInOut = (x) => {
  const t = clamp(x, 0, 1);
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
};
const TAU = Math.PI * 2;

/* The candy's measurements, taken from the reference: a rolled paper tube
   pressed flat, with a puffed middle, flared sealed ends, crimped ridges and
   pinked edges. Lengths are in scene units for the finished candy. The
   reference model works at half=1, so these are that model scaled by 2.675,
   keeping its length of 5.35 and matching the paper's girth to the wrapper. */
const CANDY = {
  half: 2.675,
  sealStart: 1.605,
  width: 1.605,
  waist: 1.3375,
  thick: 0.66875,
  neck: 0.173875,
  flare: 0.093625,
  pitch: 0.19795,
  depth: 0.1177,
};
const CANDY_LEN = CANDY.half * 2;
const CANDY_PERIM = CANDY.width * 4;
const CANDY_R = CANDY_PERIM / TAU;
const CANDY_CUT_Z = 0.68 * 2.675;
const CANDY_CRIMP_Z = 0.7 * 2.675;
const SHEET_W = CANDY_LEN;
const SHEET_H = CANDY_PERIM;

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
    this.candyParams = {
      pinchL: 0, pinchR: 0, crimpL: 0, crimpR: 0, cutL: 0, cutR: 0, sticker: 0, roll: 0,
    };
    this.targetParams = {
      pinchL: 0, pinchR: 0, crimpL: 0, crimpR: 0, cutL: 0, cutR: 0, sticker: 0, roll: 0,
    };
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
    this.camera.position.set(0, 13.6, 7.2);
    this.camera.lookAt(0, 0, 0.2);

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
    try {
      this.buildTable();
      this.buildSlip();
      this.buildSheet();
      this.buildCandy();
      this.buildBox();
      this.buildTools();
    } catch (err) {
      console.error(err);
      this.onFail(err);
      return;
    }

    // Start drawing before the textures arrive, so a slow or stalled image
    // never leaves a phone with an empty stage. Textures are swapped in as
    // they load.
    this.ready = true;
    this.resize();
    this.onReady();
    this.renderer.setAnimationLoop(() => this.tick());
    this.loadAssets().catch((err) => console.warn(err));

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
    this.renderer.domElement.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
      this.onFail(new Error("WebGL context lost"));
    });
  }

  async loadAssets() {
    const loader = new THREE.TextureLoader();
    const aniso = this.renderer.capabilities.getMaxAnisotropy();
    // Never let one slow image keep the whole scene off the screen.
    const load = (url, srgb = true) =>
      new Promise((resolve) => {
        let done = false;
        const finish = (tex) => {
          if (done) return;
          done = true;
          clearTimeout(timer);
          if (tex) {
            tex.anisotropy = aniso;
            if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
          }
          resolve(tex || null);
        };
        const timer = setTimeout(() => finish(null), 12000);
        loader.load(url, (tex) => finish(tex), undefined, () => finish(null));
      });

    const [table, grain] = await Promise.all([
      load("assets/table.webp"),
      load("assets/paper-grain.webp", false),
    ]);
    if (table) {
      table.wrapS = table.wrapT = THREE.ClampToEdgeWrapping;
      table.repeat.set(1, 1);
      table.center.set(0.5, 0.5);
      table.rotation = Math.PI / 2;
      this.textures.table = table;
      this.tableMesh.material.map = table;
      this.tableMesh.material.needsUpdate = true;
    }
    if (grain) this.textures.grain = grain;

    const entries = await Promise.all(
      PAPERS.map(async (p) => [p.key, await load(`assets/papers/${p.key}.webp`)])
    );
    for (const [key, tex] of entries) if (tex) this.paperTextures[key] = tex;
    for (const p of PAPERS) this.backTextures[p.key] = this.makeBackTexture(p);

    const sheetPaper = this.paperTextures[this.paperKey];
    if (sheetPaper) {
      this.sheetFrontMat.map = sheetPaper;
      this.sheetFrontMat.color.set(0xffffff);
      this.sheetFrontMat.needsUpdate = true;
      this.candyMat.map = sheetPaper;
      this.candyMat.color.set(0xffffff);
      this.candyMat.needsUpdate = true;
    }
    this.updateLidTextures();
    this.drawSlip(this.currentWish || "");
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
    const H = SHEET_H;
    const R = CANDY_R;
    const L = p * H;
    for (let i = 0, j = 0; i < pos.count; i++, j += 3) {
      const x = base[j];
      const y = base[j + 1];
      const bz = base[j + 2];
      const d = H / 2 - y; // 0 at the leading (far) edge
      let yy = y;
      let zz = bz;
      if (p > 0.001 && d < L) {
        // the leading part wraps once around a tube of the candy's girth
        const theta = (L - d) / R;
        yy = (H - L) * 0.5 + R * Math.sin(theta);
        zz = R * (1 - Math.cos(theta)) + bz;
      } else if (p > 0.001) {
        // the flat part slides as the rolled tube takes up the paper
        yy = y + L * 0.5;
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
      color: paperOf(this.paperKey).base,
      roughness: 0.94,
      metalness: 0,
      side: THREE.DoubleSide,
    });
    this.sheetMesh = new THREE.Mesh(new THREE.PlaneGeometry(SHEET_W, SHEET_H, 72, 96), this.sheetFrontMat);
    this.sheetMesh.rotation.x = -Math.PI / 2;
    this.sheetMesh.receiveShadow = true;
    this.sheetMesh.castShadow = true;
    this.sheet.add(this.sheetMesh);

    const geo = this.sheetMesh.geometry;
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i) / (SHEET_W / 2);
      const y = pos.getY(i) / (SHEET_H / 2);
      pos.setZ(i, (Math.pow(Math.abs(x), 5) * 0.05 + Math.pow(Math.abs(y), 5) * 0.04));
    }
    geo.computeVertexNormals();
    geo.userData.base = Float32Array.from(geo.attributes.position.array);

    this.addContactShadow(this.sheet, 6.5, 7.7, 0.5);
    this.sheetShadow = this.sheet.children[this.sheet.children.length - 1];
    this.glueMark = new THREE.Mesh(
      new THREE.PlaneGeometry(4.9, 0.4),
      new THREE.MeshBasicMaterial({ color: 0x8fd2ee, transparent: true, opacity: 0.82, depthWrite: false })
    );
    this.glueMark.rotation.x = -Math.PI / 2;
    this.glueMark.position.set(-2.45, 0.08, SHEET_H / 2 - 0.42);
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
    const cutZ = CANDY_CUT_Z.toFixed(4);
    const crimpZ = CANDY_CRIMP_Z.toFixed(4);
    const pitch = CANDY.pitch.toFixed(4);
    const half = CANDY.half.toFixed(4);
    const depth = CANDY.depth.toFixed(4);
    const sealA = (CANDY.sealStart + 0.013375).toFixed(4);
    const sealB = (CANDY.sealStart + 0.1605).toFixed(4);
    const candyUniforms = {
      uCut: { value: new THREE.Vector2(0, 0) },
      uCrimp: { value: new THREE.Vector2(0, 0) },
    };
    this.candyUniforms = candyUniforms;
    this.candyMat = new THREE.MeshStandardMaterial({
      color: paperOf(this.paperKey).base,
      roughness: 0.9,
      metalness: 0,
      side: THREE.DoubleSide,
      alphaToCoverage: true,
    });
    this.candyMat.onBeforeCompile = (shader) => {
      shader.uniforms.uCut = candyUniforms.uCut;
      shader.uniforms.uCrimp = candyUniforms.uCrimp;
      shader.vertexShader = shader.vertexShader
        .replace(
          "#include <common>",
          "#include <common>\nattribute vec3 rest;\nvarying vec3 vRest;\nvarying vec3 vAcross;"
        )
        .replace(
          "#include <begin_vertex>",
          "#include <begin_vertex>\nvRest = rest;\nvAcross = normalize((modelViewMatrix * vec4(0.0, 0.0, 1.0, 0.0)).xyz);"
        );
      shader.fragmentShader = shader.fragmentShader
        .replace(
          "#include <common>",
          "#include <common>\nvarying vec3 vRest;\nvarying vec3 vAcross;\nuniform vec2 uCut;\nuniform vec2 uCrimp;"
        )
        .replace(
          "#include <normal_fragment_maps>",
          `#include <normal_fragment_maps>
  float wcSealed = smoothstep(${sealA}, ${sealB}, abs(vRest.x));
  float wcCrimp = vRest.x > 0.0 ? uCrimp.y : uCrimp.x;
  wcCrimp = wcSealed * step(vRest.z, mix(${(-CANDY_CRIMP_Z).toFixed(4)}, ${crimpZ}, wcCrimp)) * step(0.001, wcCrimp);
  normal = normalize(normal + vAcross * (-cos(vRest.z * 6.2831853 / ${pitch}) * 1.25 * wcCrimp));`
        )
        .replace(
          "#include <alphatest_fragment>",
          `#include <alphatest_fragment>
  float wcTooth = abs(fract(vRest.z / ${pitch}) - 0.5) * 2.0;
  float wcPinked = abs(vRest.x) - (${half} - ${depth} * wcTooth);
  float wcSoft = max(fwidth(wcPinked), 1e-4);
  float wcCut = vRest.x > 0.0 ? uCut.y : uCut.x;
  float wcShorn = step(mix(${cutZ}, ${(-CANDY_CUT_Z).toFixed(4)}, wcCut), vRest.z) * step(0.001, wcCut);
  float wcKept = 1.0 - smoothstep(-wcSoft, wcSoft, wcPinked);
  float wcThere = mix(1.0, wcKept, wcShorn);
  if (wcThere < 0.5) discard;`
        );
    };
    this.candyMat.customProgramCacheKey = () => "wc-candy-craft";
    this.candyMesh = new THREE.Mesh(new THREE.BufferGeometry(), this.candyMat);
    this.candyMesh.castShadow = true;
    this.candyMesh.receiveShadow = true;
    this.candy.add(this.candyMesh);

    this.stickerCanvas = makeCanvas(256, 256);
    this.stickerTex = new THREE.CanvasTexture(this.stickerCanvas);
    this.stickerTex.colorSpace = THREE.SRGBColorSpace;
    const stickerMat = new THREE.MeshBasicMaterial({ map: this.stickerTex, transparent: true, depthWrite: false, side: THREE.DoubleSide });
    const stickerGeo = new THREE.PlaneGeometry(0.72, 0.72, 12, 12);
    stickerGeo.rotateX(-Math.PI / 2);
    const sPos = stickerGeo.attributes.position;
    for (let i = 0; i < sPos.count; i++) {
      const x = sPos.getX(i);
      const z = sPos.getZ(i) + 0.12;
      sPos.setZ(i, z);
      sPos.setY(i, this.candyTopY(x, z) + 0.008);
    }
    stickerGeo.computeVertexNormals();
    this.stickerPlane = new THREE.Mesh(stickerGeo, stickerMat);
    this.stickerPlane.renderOrder = 3;
    this.candy.add(this.stickerPlane);
    this.stickerPlane.visible = false;

    this.candyShadow = this.addContactShadow(this.candy, 6.7, 4.0, 0.42);
    this.candy.scale.set(0.001, 0.001, 0.001);
    this.candy.visible = false;
    this.rebuildCandy();
    this.setCandySticker("heart");
  }

  // the height of the candy's upper surface at a point, for laying the sticker on it
  candyTopY(x, z) {
    const S = CANDY.half;
    const a = Math.abs(x) / S;
    const t0 = Math.min(1, a / 0.61);
    const u = Math.max(0.0035, 0.25 * Math.sqrt(Math.max(0, 1 - Math.pow(t0, 3.4))));
    const q = u / 0.25;
    let w = 0.6 - 0.1 * Math.pow(q, 1.3);
    const g = (a - 0.57) / 0.13;
    w -= 0.065 * Math.exp(-g * g);
    w += 0.035 * smoothstep(0.6, 1, a);
    const ct = clamp(z / (w * S), -0.999, 0.999);
    const st = Math.sqrt(1 - ct * ct);
    const hh = Math.pow(st, 1.3);
    const sw = smoothstep(0.2, 0.47, a) * (1 - smoothstep(0.555, 0.615, a));
    const wrinkle =
      0.024 * sw *
      Math.sin(7.3 * ct + 5 * a) *
      (0.55 + 0.45 * Math.cos(2.7 * ct));
    let d = (u + wrinkle * (u / 0.25 + 0.12)) * hh;
    d += smoothstep(0.58, 0.63, a) * (
      0.009 * Math.sin(6.1 * ct + 7 * a) +
      0.06 * (ct * ct - 0.33) * Math.max(0, a - 0.6)
    );
    return d * S;
  }

  candyGeometry({ pinchL = 1, pinchR = 1, size = CANDY_LEN, pinked = false, withRest = false } = {}) {
    const k = size / CANDY_LEN;
    const S = CANDY.half * k; // the reference model's unit, scaled into the scene
    const tubeR = CANDY_R * k;
    const rings = 126;
    const seg = 96;
    const vs = seg + 1;
    const ringX = new Float32Array(rings + 1);
    const ringU = new Float32Array(rings + 1);
    const ringW = new Float32Array(rings + 1);
    const ringA = new Float32Array(rings + 1);
    for (let i = 0; i <= rings; i++) {
      const xr = -1 + (2 * i) / rings;
      const a = Math.abs(xr);
      // how puffy it is: full in the middle, paper-flat where it is sealed
      const t0 = Math.min(1, a / (0.6 + 0.01));
      const u = Math.max(0.0035, 0.25 * Math.sqrt(Math.max(0, 1 - Math.pow(t0, 3.4))));
      const q = u / 0.25;
      // how wide it is: a waist in the middle, a neck, then flared at the seal
      let w = 0.6 - (0.6 - 0.5) * Math.pow(q, 1.3);
      const g = (a - (0.6 - 0.03)) / 0.13;
      w -= 0.065 * Math.exp(-g * g);
      w += 0.035 * smoothstep(0.6, 1, a);
      ringX[i] = xr * S;
      ringU[i] = u;
      ringW[i] = w;
      ringA[i] = a;
    }
    const positions = new Float32Array((rings + 1) * vs * 3);
    const restPos = withRest ? new Float32Array((rings + 1) * vs * 3) : null;
    const uvs = new Float32Array((rings + 1) * vs * 2);
    const indices = [];
    for (let i = 0; i <= rings; i++) {
      const x0 = ringX[i];
      const a = ringA[i];
      const u = ringU[i];
      const w = ringW[i];
      const left = x0 < 0;
      const sideFlag = left ? 1 : 0;
      const h = smoothstep(0.12, 0.62, a);
      const sidePinch = left ? pinchL : pinchR;
      const pinch = sidePinch * h + Math.min(pinchL, pinchR) * (1 - h);
      for (let j = 0; j <= seg; j++) {
        // start the wrap at the underside, so the paper's seam is hidden
        const ang = (j / seg) * TAU + Math.PI * 1.5;
        const ct = Math.cos(ang);
        const st = Math.sin(ang);
        const hh = Math.sign(st) * Math.pow(Math.abs(st), 1.3);
        // the paper's own soft swell, and the shallow bow across a sealed end
        const sw = smoothstep(0.2, 0.47, a) * (1 - smoothstep(0.555, 0.615, a));
        const wrinkle =
          0.024 * sw *
          Math.sin(7.3 * ct + 1.9 * sideFlag + 5 * a) *
          (0.55 + 0.45 * Math.cos(2.7 * ct + 1.3 * 1.9 * sideFlag));
        let d = (u + wrinkle * (u / 0.25 + 0.12)) * hh;
        d += smoothstep(0.6 - 0.02, 0.6 + 0.03, a) * (
          0.009 * Math.sin(6.1 * ct + 7 * a + 1.7 * sideFlag) +
          0.06 * (ct * ct - 0.33) * Math.max(0, a - 0.6)
        );
        let restX = x0;
        const restY = d * S;
        const restZ = (w * ct) * S;
        // a small candy in the box has its pinked cut baked into the mesh
        if (pinked) {
          const frac = (w * ct) / 0.074;
          const tooth = Math.abs(frac - Math.floor(frac) - 0.5) * 2;
          const allowed = (1 - 0.044 * tooth) * S;
          if (Math.abs(restX) > allowed) restX = Math.sign(restX) * allowed;
        }
        const tubeY = tubeR * st;
        const tubeZ = tubeR * ct;
        const y = tubeY + (restY - tubeY) * pinch;
        const z = tubeZ + (restZ - tubeZ) * pinch;
        const o = (i * vs + j) * 3;
        positions[o] = restX;
        positions[o + 1] = y;
        positions[o + 2] = z;
        if (restPos) {
          restPos[o] = restX;
          restPos[o + 1] = restY;
          restPos[o + 2] = restZ;
        }
        const uv = (i * vs + j) * 2;
        uvs[uv] = (x0 / S + 1) * 0.5;
        uvs[uv + 1] = j / seg;
      }
    }
    for (let i = 0; i < rings; i++) {
      for (let j = 0; j < seg; j++) {
        const a = i * vs + j;
        const b = a + vs;
        indices.push(a, b, a + 1, b, b + 1, a + 1);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
    if (restPos) geo.setAttribute("rest", new THREE.BufferAttribute(restPos, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }

  rebuildCandy() {
    const p = this.candyParams;
    const sig = [p.pinchL, p.pinchR].map((v) => v.toFixed(3)).join("|");
    if (sig === this.lastGeo) return;
    this.lastGeo = sig;
    const old = this.candyMesh.geometry;
    this.candyMesh.geometry = this.candyGeometry({
      pinchL: p.pinchL,
      pinchR: p.pinchR,
      withRest: true,
    });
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
    this.stickerPlane.visible = key !== "none" && this.candyParams.sticker > 0.005;
    this.stickerPlane.scale.setScalar(1 + 0.18 * (1 - this.candyParams.sticker));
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
      const mesh = new THREE.Mesh(
        this.candyGeometry({ pinchL: 1, pinchR: 1, size: 0.92, pinked: true }),
        mat
      );
      mesh.castShadow = false;
      g.add(mesh);
      const st = new THREE.Mesh(
        new THREE.PlaneGeometry(0.22, 0.22),
        new THREE.MeshBasicMaterial({ map: this.stickerTex, transparent: true, depthWrite: false })
      );
      st.rotation.x = -Math.PI / 2;
      st.position.set(0, 0.124, 0.04);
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
    ctx.fillText(to ? `给${to}` : "给你", W / 2 + 16, H / 2 - 12);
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

    // crimper: an inverted-U coral frame with a fluted roller across one sealed end
    const crimper = new THREE.Group();
    const pink = new THREE.MeshStandardMaterial({ color: 0xef8371, roughness: 0.56, metalness: 0.02 });
    const metal = new THREE.MeshStandardMaterial({ color: 0xf3f5f5, roughness: 0.46, metalness: 0.08 });
    const rollerLen = 1.1;
    const rollerR = 0.185;
    // the frame: a rounded arch, legs down on the table, roller in the gap
    const archW = 1.46;
    const archH = 0.99;
    const legW = 0.24;
    const barY = 0.72;
    const rOut = 0.12;
    const shape = new THREE.Shape();
    shape.moveTo(-archW / 2, 0);
    shape.lineTo(-archW / 2, archH - rOut);
    shape.quadraticCurveTo(-archW / 2, archH, -archW / 2 + rOut, archH);
    shape.lineTo(archW / 2 - rOut, archH);
    shape.quadraticCurveTo(archW / 2, archH, archW / 2, archH - rOut);
    shape.lineTo(archW / 2, 0);
    shape.lineTo(archW / 2 - legW, 0);
    shape.lineTo(archW / 2 - legW, barY);
    shape.lineTo(-archW / 2 + legW, barY);
    shape.lineTo(-archW / 2 + legW, 0);
    shape.closePath();
    const archGeo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.16, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 2, curveSegments: 10,
    });
    const arch = new THREE.Mesh(archGeo, pink);
    arch.position.z = -0.26;
    crimper.add(arch);
    // fluted roller, axis along x, rolling across z
    const flutes = 15;
    const fluteDepth = 0.036;
    const spinGeo = (() => {
      const segX = 4;
      const segA = flutes * 8;
      const pos = [];
      const idx = [];
      for (let i = 0; i <= segX; i++) {
        const x = -rollerLen / 2 + (rollerLen * i) / segX;
        for (let j = 0; j <= segA; j++) {
          const a = (j / segA) * TAU;
          const rr = rollerR * (1 - fluteDepth + fluteDepth * Math.cos(flutes * a));
          pos.push(x, Math.cos(a) * rr, Math.sin(a) * rr);
        }
      }
      for (let i = 0; i < segX; i++) {
        for (let j = 0; j < segA; j++) {
          const a = i * (segA + 1) + j;
          const b = a + segA + 1;
          idx.push(a, b, a + 1, a + 1, b, b + 1);
        }
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
      g.setIndex(idx);
      g.computeVertexNormals();
      return g;
    })();
    const spinner = new THREE.Group();
    spinner.position.y = rollerR;
    const roller = new THREE.Mesh(spinGeo, metal);
    spinner.add(roller);
    const capR = rollerR * 0.995;
    for (const sx of [-1, 1]) {
      const cap = new THREE.Mesh(new THREE.CircleGeometry(capR, 40), metal);
      cap.rotation.y = (sx * Math.PI) / 2;
      cap.position.x = (sx * rollerLen) / 2;
      spinner.add(cap);
    }
    crimper.add(spinner);
    const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.2, 14), metal);
    axle.rotation.z = Math.PI / 2;
    axle.position.set(rollerLen / 2 + 0.08, rollerR, 0);
    crimper.add(axle);
    const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.1, 18), metal);
    knob.rotation.z = Math.PI / 2;
    knob.position.set(rollerLen / 2 + 0.21, rollerR, 0);
    crimper.add(knob);
    crimper.position.set((CANDY.sealStart + CANDY.half) / 2, 0.021, 0);
    crimper.userData.baseScale = 1;
    crimper.userData.spinner = spinner;
    crimper.userData.rollerR = rollerR;
    crimper.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    this.scene.add(crimper);
    this.tools.crimper = crimper;
    crimper.visible = false;
    this.addContactShadow(crimper, 2.2, 1.3, 0.34);

    // pinking shears: narrow mint blades standing up-outward with green loops at the table,
    // built from the reference tool's proportions and tilted by its own basis
    const shears = new THREE.Group();
    const mint = new THREE.MeshStandardMaterial({
      color: 0xa5ded5,
      roughness: 0.34,
      metalness: 0.12,
      side: THREE.DoubleSide,
    });
    const loopGreen = new THREE.MeshStandardMaterial({ color: 0x8fc94d, roughness: 0.42, metalness: 0.04 });
    const screwSteel = new THREE.MeshStandardMaterial({ color: 0xc9d6d4, roughness: 0.34, metalness: 0.45 });
    const bladeGeo = (() => {
      const h = 0.16;
      const L = 2.0;
      const M = 0.157;
      const y0 = 0.225;
      const step = 0.099;
      const count = Math.floor((L - y0 - M) / step);
      const w = (e) => h * (1 - 0.38 * Math.pow(e / L, 2));
      const shape = new THREE.Shape();
      shape.moveTo(-h, M);
      for (let i = 1; i <= count; i++) {
        shape.lineTo(-h + (i % 2 ? -0.0455 : 0.0455), M + i * step);
      }
      const b = M + count * step;
      shape.lineTo(-h, b + 0.032);
      shape.quadraticCurveTo(-h + 0.008, L + 0.016, (-h + w(L)) / 2, L + 0.02);
      shape.quadraticCurveTo(w(L), L, w(L - 0.16), L - 0.16);
      for (let e = L - 0.29; e > M + 0.032; e -= 0.128) shape.lineTo(w(e), e);
      shape.lineTo(w(M), M);
      const q = Math.atan2(M, w(M));
      shape.absarc(0, 0, 0.225, q, -Math.PI - Math.atan2(M, h), true);
      shape.closePath();
      return new THREE.ExtrudeGeometry(shape, {
        depth: 0.05, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2, curveSegments: 12,
      });
    })();
    const loop = (cx, cy, rx, ry, tilt) => {
      const g = new THREE.Group();
      g.position.set(cx, cy, 0);
      const tube = (rx + ry) * 0.13;
      const m = new THREE.Mesh(new THREE.TorusGeometry((rx + ry) / 2 - tube, tube, 12, 40), loopGreen);
      m.scale.set(rx / ry, 1, 1);
      m.rotation.z = tilt;
      g.add(m);
      const sx = 0;
      const sy = -0.12;
      const dx = cx - sx;
      const dy = cy - sy;
      const len = Math.hypot(dx, dy) * 0.8;
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.075, len, 0.05), loopGreen);
      bar.position.set(sx + dx * 0.42, sy + dy * 0.42, 0);
      bar.rotation.z = Math.atan2(-dx, dy);
      g.add(bar);
      return g;
    };
    const arm = (sign) => {
      const g = new THREE.Group();
      const blade = new THREE.Mesh(bladeGeo, mint);
      blade.scale.x = sign;
      blade.position.z = sign * 0.035;
      g.add(blade);
      g.add(loop(sign > 0 ? -0.55 : 0.47, sign > 0 ? -1.28 : -1.16, sign > 0 ? 0.33 : 0.26, sign > 0 ? 0.4 : 0.28, sign > 0 ? 0.38 : 0));
      return g;
    };
    const armA = arm(1);
    const armB = arm(-1);
    shears.add(armA);
    shears.add(armB);
    shears.userData.arms = [armA, armB];
    const screw = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.17, 24), screwSteel);
    screw.rotation.x = Math.PI / 2;
    shears.add(screw);
    const baseQ = new THREE.Quaternion().setFromRotationMatrix(
      new THREE.Matrix4().makeBasis(
        new THREE.Vector3(-0.795601620036366, 0.6058201566434628, 0),
        new THREE.Vector3(0.6058201566434628, 0.795601620036366, 0),
        new THREE.Vector3(0, 0, -1)
      )
    );
    shears.userData.baseQ = baseQ;
    shears.userData.flipQ = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI).multiply(baseQ);
    shears.position.set(CANDY.half - CANDY.depth / 2, 1.02, 0);
    shears.quaternion.copy(baseQ);
    shears.userData.baseScale = 1;
    shears.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    this.scene.add(shears);
    this.tools.shears = shears;
    shears.visible = false;
    this.addContactShadow(shears, 1.2, 1.0, 0.28);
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
          this.sheetFrontMat.color.set(0xffffff);
          this.sheetFrontMat.needsUpdate = true;
          this.candyMat.map = tex;
          this.candyMat.color.set(0xffffff);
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
      this.sheetFrontMat.map = tex || null;
      this.sheetFrontMat.color.set(tex ? 0xffffff : paperOf(this.paperKey).base);
      this.sheetFrontMat.needsUpdate = true;
      this.candyMat.map = tex || null;
      this.candyMat.color.set(tex ? 0xffffff : paperOf(this.paperKey).base);
      this.candyMat.needsUpdate = true;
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
      boxPos.set(4.4, 0, -3.2);
      boxScale = 1.45;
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
    // the two ends are worked in turn, +x first, as in the reference
    const sides = (p) => {
      if (p <= 0) return [0, 0];
      if (p >= 1) return [1, 1];
      const r = easeInOut(p * 2);
      const l = easeInOut((p - 0.5) * 2);
      return [l, r];
    };
    let pinchL = 0;
    let pinchR = 0;
    let crimpL = 0;
    let crimpR = 0;
    let cutL = 0;
    let cutR = 0;
    let sticker = 0;
    if (idx > pinchIdx || idx === boxIdx) { pinchL = 1; pinchR = 1; }
    else if (idx === pinchIdx) [pinchL, pinchR] = sides(progress);
    if (idx > crimpIdx || idx === boxIdx) { crimpL = 1; crimpR = 1; }
    else if (idx === crimpIdx) [crimpL, crimpR] = sides(progress);
    if (idx > cutIdx || idx === boxIdx) { cutL = 1; cutR = 1; }
    else if (idx === cutIdx) [cutL, cutR] = sides(progress);
    if (idx > stickerIdx || idx === boxIdx) sticker = 1;
    else if (idx === stickerIdx) sticker = this.progress;
    if (idx < pinchIdx) sticker = 0;
    this.targetParams = { pinchL, pinchR, crimpL, crimpR, cutL, cutR, sticker, roll: idx === rollIdx ? progress : 1 };

    // the tube sits on the table; as it's pressed flat the candy settles onto it,
    // so its middle rises out of the table and its sealed ends lie flush
    const flatness = easeInOut(Math.min(pinchL, pinchR));
    const candyY = isCraft && idx === rollIdx ? 1.047 : 1.047 + (0.015 - 1.047) * flatness;
    const candyZ = isCraft && idx === rollIdx ? -(SHEET_H / 2) * (1 - easeInOut(progress)) : 0.15;
    this.layout.candy = { scale: candyScale, pos: new THREE.Vector3(0, candyY, candyZ) };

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
      const cols = list.length === 1 ? 1 : list.length <= 4 ? 2 : 3;
      const rows = Math.ceil(list.length / cols);
      const col = i % cols;
      const row = Math.floor(i / cols);
      const rowCount = Math.min(cols, list.length - row * cols);
      const sc = list.length > 8 ? 0.82 : 1;
      // keep the whole candy inside the walls at any turn: the turned body
      // reaches at most half its length out from the centre
      const reach = 0.46 * sc;
      const lim = this.S / 2 - this.TH - reach - 0.015;
      const inWall = (v) => Math.max(-lim, Math.min(lim, v));
      const x = inWall((col - (rowCount - 1) / 2) * (this.S * 0.25));
      const z = inWall((row - (rows - 1) / 2) * (this.S * 0.23));
      g.position.set(x, this.H * 0.84 + (i % 3) * 0.015, z);
      g.rotation.set(0, (i * 2.399) % TAU, 0.02);
      if (g.userData.material.map !== this.paperTextures[c.paper]) {
        g.userData.material.map = this.paperTextures[c.paper] || null;
        g.userData.material.needsUpdate = true;
      }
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
        this.sheetFrontMat.color.set(0xffffff);
        this.sheetFrontMat.needsUpdate = true;
      }
    }
    if (this.layout.candy) {
      lerpS(this.candy, this.layout.candy.scale);
      lerp3(this.candy, this.layout.candy.pos);
      this.candy.visible = this.candy.scale.x > 0.01;
      if (this.candyShadow) {
        this.candyShadow.position.y = 0.002 - this.candy.position.y;
        this.candyShadow.material.opacity = 0.42 * smoothstep(0.35, 0.85, this.candy.scale.x);
      }
    }
    if (this.layout.box) {
      lerpS(this.box, this.layout.box.scale);
      lerp3(this.box, this.layout.box.pos);
    }

    // candy params
    const tp = this.targetParams;
    let changed = false;
    for (const key of ["pinchL", "pinchR", "crimpL", "crimpR", "cutL", "cutR", "sticker"]) {
      const v = damp(this.candyParams[key], tp[key], key === "pinchL" || key === "pinchR" ? 9 : 12, dt);
      if (Math.abs(v - this.candyParams[key]) > 0.0005) changed = true;
      this.candyParams[key] = v;
    }
    if (this.candyUniforms) {
      this.candyUniforms.uCut.value.set(this.candyParams.cutL, this.candyParams.cutR);
      this.candyUniforms.uCrimp.value.set(this.candyParams.crimpL, this.candyParams.crimpR);
    }
    if (changed) {
      this.rebuildCandy();
    }
    const stickerP = clamp(this.candyParams.sticker, 0, 1);
    this.stickerPlane.scale.setScalar(1 + 0.18 * (1 - stickerP));
    this.stickerPlane.position.set(0.01 * (1 - stickerP), 0.3 * (1 - stickerP), -0.02 * (1 - stickerP));
    this.stickerPlane.rotation.set(0, (1 - stickerP) * 0.25, 0);
    this.stickerPlane.visible = this.stickerKey !== "none" && stickerP > 0.005;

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

    // each hand step works the +x end, then the -x end, like the reference
    const sideAt = (p) => (p < 0.5 ? { side: 1, t: p * 2 } : { side: 0, t: (p - 0.5) * 2 });

    const crimper = this.tools.crimper;
    if (crimper && this.step === "crimp") {
      const { side, t } = sideAt(ap);
      const tt = clamp(t, 0, 1);
      const x = (side ? 1 : -1) * ((CANDY.sealStart + CANDY.half) / 2);
      const z = -CANDY_CRIMP_Z + 2 * CANDY_CRIMP_Z * tt;
      const press = smoothstep(0, 0.07, tt) * (1 - smoothstep(0.93, 1, tt));
      crimper.position.set(x, 0.021 - 0.008 * press, z);
      crimper.rotation.set(0, side ? 0 : Math.PI, 0);
      if (crimper.userData.spinner) crimper.userData.spinner.rotation.x = -z / (crimper.userData.rollerR || 0.185);
    }

    const shears = this.tools.shears;
    if (shears && this.step === "cut") {
      const { side, t } = sideAt(ap);
      const tt = clamp(t, 0, 1);
      const open = 0.05 + 0.2 * (0.5 + 0.5 * Math.sin(tt * 3 * TAU));
      const arms = shears.userData.arms;
      if (arms) {
        arms[0].rotation.z = open;
        arms[1].rotation.z = -open;
      }
      const gx = CANDY.half - CANDY.depth / 2;
      // the blades travel the length of the sealed end, +z down to -z
      const tipZ = CANDY_CUT_Z - 2 * CANDY_CUT_Z * tt;
      shears.position.set((side ? 1 : -1) * gx, 1.02, tipZ);
      shears.quaternion.copy(side ? shears.userData.baseQ : shears.userData.flipQ);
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
