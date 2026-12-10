export const PAPERS = [
  { key: "candy-stripes", name: "糖果条纹", size: [3.289, 2.578], base: "#f7907c", back: "#fbf6ee", card: "#e24034", print: true },
  { key: "strawberry-stripes", name: "草莓条纹", size: [3.467, 2.25], base: "#f5707c", back: "#fbf6f0", card: "#f398b8", print: true },
  { key: "bunnies", name: "小兔", size: [3.467, 2.578], base: "#f7cBCD", back: "#fcf7f4", card: "#f1aab8", print: true },
  { key: "gingham", name: "绿格纹", size: [3.319, 2.447], base: "#bdc16c", back: "#faf7ec", card: "#8ca24a", print: true },
  { key: "pool-stripes", name: "泳池条纹", size: [3.086, 2.578], base: "#57c186", back: "#f8f9f4", card: "#42aa4a", print: true },
  { key: "lemonade-stripes", name: "柠檬条纹", size: [2.806, 2.578], base: "#fbea76", back: "#fdfaee", card: "#fad634", print: true },
  { key: "bubblegum", name: "泡泡糖粉", size: [3.467, 2.578], base: "#fb76a3", back: "#fca0c0", card: "#f26898" },
  { key: "tangerine", name: "橘子橙", size: [3.467, 2.578], base: "#fcbf20", back: "#fdd260", card: "#f7ac1a" },
  { key: "lemon", name: "柠檬黄", size: [3.467, 2.578], base: "#fce22d", back: "#fdec78", card: "#fad424" },
  { key: "lime", name: "青柠绿", size: [3.467, 2.578], base: "#aada5d", back: "#c6e692", card: "#92ca4c" },
  { key: "pistachio", name: "开心果绿", size: [3.467, 2.578], base: "#d4e9a3", back: "#e4f1c6", card: "#beda88" },
  { key: "mint", name: "薄荷绿", size: [3.467, 2.578], base: "#b1e3bb", back: "#ceeed4", card: "#92d4a4" },
  { key: "sky", name: "天空蓝", size: [3.467, 2.578], base: "#8fdef9", back: "#baeafb", card: "#68c6f0" },
  { key: "powder", name: "粉蓝", size: [3.467, 2.578], base: "#c5e7f8", back: "#daf0fb", card: "#a8d4f0" },
  { key: "lilac", name: "丁香紫", size: [3.467, 2.578], base: "#e8cdf0", back: "#f0def6", card: "#d4b6e8" },
  { key: "violet", name: "紫罗兰", size: [3.467, 2.578], base: "#5048a2", back: "#7a72c0", card: "#463e96" },
];

export const LID_PAPERS = PAPERS.filter((p) => !p.print);

export const STICKERS = [
  { key: "none", name: "不贴" },
  { key: "heart", name: "爱心", size: 0.24 },
  { key: "star", name: "金星", size: 0.25 },
  { key: "strawberry", name: "草莓", size: 0.3 },
  { key: "cherries", name: "樱桃", size: 0.32 },
  { key: "seal", name: "花朵印章", size: 0.3 },
  { key: "forget-me-not", name: "勿忘我", size: 0.36 },
  { key: "plumeria", name: "鸡蛋花", size: 0.36 },
];

export const FILLERS = [
  { key: "rainbow", name: "彩虹", colors: ["#ea4054", "#fac834", "#4cb060", "#52a4ec", "#f692ba", "#fcfaf6", "#f88434", "#a078dc"] },
  { key: "blush", name: "腮红", colors: ["#f8bccc", "#f092ac", "#fcdee6", "#fdfaf8"] },
  { key: "kraft", name: "牛皮纸", colors: ["#cca270", "#ba8c5a", "#dab88a"] },
  { key: "snow", name: "雪白", colors: ["#ffffff", "#f7f5f1", "#eceae5"] },
];

export const RIBBONS = [
  { key: "cream", name: "奶油缎带", kind: "satin", color: "#f2ead8", dark: "#d8cbb0" },
  { key: "blush", name: "腮红缎带", kind: "satin", color: "#f3cfd6", dark: "#d9a5b0" },
  { key: "cherry", name: "樱桃缎带", kind: "satin", color: "#c93248", dark: "#9d1f33" },
  { key: "sage", name: "鼠尾草缎带", kind: "satin", color: "#b9c7ad", dark: "#93a486" },
  { key: "navy", name: "藏青缎带", kind: "satin", color: "#27324f", dark: "#141d33" },
  { key: "picnic", name: "红格纹缎带", kind: "check", color: "#ce343a", light: "#fcf8f2" },
  { key: "check", name: "绿格纹缎带", kind: "check", color: "#4f8a52", light: "#fbf8ee" },
  { key: "none", name: "无蝴蝶结", kind: "none", color: "#ffffff", dark: "#dddddd" },
];

export const STEPS = [
  {
    key: "write",
    name: "写下愿望",
    hint: "在纸条上写下愿望",
    how: "写在一张纸条上，待会儿卷进糖果里。",
  },
  {
    key: "slip",
    name: "卷起纸条",
    hint: "沿着纸条拖动，把它卷起来",
    how: "沿着纸条拖动，把它卷得紧一点。",
    hand: true,
  },
  {
    key: "paper",
    name: "挑选糖纸",
    hint: "挑一张糖纸把它包起来",
  },
  {
    key: "glue",
    name: "涂上胶水",
    hint: "沿着底边拖动，涂上胶水",
    how: "用胶棒沿着纸的底边涂一遍：横着拖过去。",
    hand: true,
  },
  {
    key: "roll",
    name: "卷成糖果",
    hint: "向下拖动，把糖纸卷在纸条上",
    how: "把糖纸绕着纸条卷成筒：顺着它向下拖。",
    hand: true,
  },
  {
    key: "pinch",
    name: "捏紧两端",
    hint: "按住两端，把它们捏扁",
    how: "按住糖果的两端，捏扁。",
    hand: true,
  },
  {
    key: "crimp",
    name: "压出褶边",
    hint: "用压褶器压过两端",
    how: "把两端放进压褶器里压一遍：向下拖。",
    hand: true,
  },
  {
    key: "cut",
    name: "剪出花边",
    hint: "用花边剪沿着两端剪上去",
    how: "用花边剪把两端剪出锯齿：沿着它向上拖。",
    hand: true,
  },
  {
    key: "sticker",
    name: "贴上贴纸",
    hint: "点一下糖果，把贴纸贴上去",
    hand: true,
  },
  {
    key: "box",
    name: "放进盒子",
    hint: "全部做好了",
  },
];

export const STEP_KEYS = STEPS.map((s) => s.key);
export const MAX_CANDIES = 12;
export const LIMITS = { to: 24, from: 24, wish: 140 };
export const CANDY_COMBOS = [
  ["candy-stripes", "heart"],
  ["bubblegum", "heart"],
  ["lemon", "star"],
  ["pool-stripes", "none"],
  ["lilac", "heart"],
  ["bunnies", "none"],
  ["mint", "heart"],
  ["tangerine", "cherries"],
  ["strawberry-stripes", "none"],
  ["sky", "heart"],
  ["gingham", "strawberry"],
  ["violet", "star"],
];

export const DEFAULT_DESIGN = {
  to: "",
  from: "",
  lid: "bubblegum",
  ribbon: "cream",
  filler: "rainbow",
  photo: "",
};

export function makeCandy(index = 0) {
  const [paper, sticker] = CANDY_COMBOS[index % CANDY_COMBOS.length];
  return {
    wish: "",
    paper,
    sticker,
    step: "write",
    uid: `c${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`,
  };
}

export function paperOf(key) {
  return PAPERS.find((p) => p.key === key) || PAPERS[0];
}
export function stickerOf(key) {
  return STICKERS.find((s) => s.key === key) || STICKERS[0];
}
export function fillerOf(key) {
  return FILLERS.find((f) => f.key === key) || FILLERS[0];
}
export function ribbonOf(key) {
  return RIBBONS.find((r) => r.key === key) || RIBBONS[0];
}
export function stepIndex(key) {
  return STEP_KEYS.indexOf(key);
}

export function cleanWish(value, max = LIMITS.wish) {
  return String(value ?? "")
    .replace(/\r\n?/g, "\n")
    .replace(/[\u0000-\u0009\u000b-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2060\ufeff]+/g, " ")
    .split("\n")
    .map((line) => line.replace(/\s+/g, " ").trim())
    .filter(Boolean)
    .slice(0, 4)
    .join("\n")
    .slice(0, max);
}

export function cleanName(value, max = LIMITS.to) {
  return String(value ?? "")
    .replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2060\ufeff]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

export function normalizeDesign(input = {}) {
  const papers = Array.isArray(input.papers) ? input.papers.filter((p) => typeof p === "string" && /^data:image\/(jpeg|webp|png);base64,/.test(p)).slice(0, 4) : [];
  const candies = (Array.isArray(input.candies) ? input.candies : []).slice(0, MAX_CANDIES).map((c = {}) => ({
    wish: cleanWish(c.wish),
    paper: PAPERS.some((p) => p.key === c.paper) || (typeof c.paper === "string" && c.paper.startsWith("own-")) ? c.paper : PAPERS[0].key,
    sticker: STICKERS.some((s) => s.key === c.sticker) ? c.sticker : "none",
    step: "done",
  }));
  const photo = typeof input.photo === "string" && /^data:image\/(jpeg|webp|png);base64,/.test(input.photo) ? input.photo : "";
  return {
    v: 1,
    to: cleanName(input.to, LIMITS.to),
    from: cleanName(input.from, LIMITS.from),
    lid: LID_PAPERS.some((p) => p.key === input.lid) ? input.lid : DEFAULT_DESIGN.lid,
    ribbon: RIBBONS.some((r) => r.key === input.ribbon) ? input.ribbon : DEFAULT_DESIGN.ribbon,
    filler: FILLERS.some((f) => f.key === input.filler) ? input.filler : DEFAULT_DESIGN.filler,
    candies: candies.length ? candies : [makeCandy(0)],
    ...(photo ? { photo } : {}),
    ...(papers.length ? { papers } : {}),
  };
}
