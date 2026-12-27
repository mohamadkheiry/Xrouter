import { isSupportedLocale } from "./config.js";

const rtl = new Set(["fa", "ar", "he", "ur"]);
export const directionFor = (locale) => rtl.has(locale) ? "rtl" : "ltr";

// Names on the left are stable storage IDs. CSS stacks are never read from storage.
const families = {
  system: ["", "system-ui, sans-serif"],
  inter: ["Inter", '"Inter Variable", system-ui, sans-serif'],
  serif: ["Georgia", 'Georgia, "Times New Roman", serif'],
  iran: ["ایران‌سنس (نصب محلی)", '"IRANSans", "IRANSansX", "IRANSansXFaNum", "IRANSansWeb", Tahoma, sans-serif'],
  vazir: ["وزیرمتن", '"Vazirmatn Variable", Tahoma, sans-serif'],
  naskh: ["Noto Naskh Arabic", '"Noto Naskh Arabic Variable", Tahoma, sans-serif'],
  tahoma: ["Tahoma", "Tahoma, sans-serif"],
  hebrew: ["Noto Sans Hebrew", '"Noto Sans Hebrew Variable", Arial, sans-serif'],
  thai: ["Noto Sans Thai", '"Noto Sans Thai Variable", Tahoma, sans-serif'],
  khmer: ["Noto Sans Khmer", '"Noto Sans Khmer Variable", "Khmer UI", sans-serif'],
  devanagari: ["Noto Sans Devanagari", '"Noto Sans Devanagari Variable", Mangal, sans-serif'],
  bengali: ["Noto Sans Bengali", '"Noto Sans Bengali Variable", Vrinda, sans-serif'],
  simplified: ["黑体", '"Microsoft YaHei", "PingFang SC", "Noto Sans CJK SC", sans-serif'],
  song: ["宋体", 'SimSun, "Songti SC", "Noto Serif CJK SC", serif'],
  traditional: ["黑體", '"Microsoft JhengHei", "PingFang TC", "Noto Sans CJK TC", sans-serif'],
  ming: ["明體", 'PMingLiU, "Songti TC", "Noto Serif CJK TC", serif'],
  gothic: ["ゴシック体", '"Yu Gothic", "Hiragino Kaku Gothic ProN", "Noto Sans CJK JP", sans-serif'],
  mincho: ["明朝体", '"Yu Mincho", "Hiragino Mincho ProN", "Noto Serif CJK JP", serif'],
  malgun: ["고딕체", '"Malgun Gothic", "Apple SD Gothic Neo", "Noto Sans CJK KR", sans-serif'],
  batang: ["명조체", 'Batang, "AppleMyungjo", "Noto Serif CJK KR", serif'],
};
const byScript = {
  fa: ["vazir", "iran", "naskh", "tahoma"],
  ar: ["naskh", "tahoma"], ur: ["naskh", "tahoma"],
  he: ["hebrew", "tahoma"], hi: ["devanagari"], bn: ["bengali"],
  th: ["thai", "tahoma"], km: ["khmer"],
  "zh-CN": ["simplified", "song"], "zh-TW": ["traditional", "ming"],
  ja: ["gothic", "mincho"], ko: ["malgun", "batang"],
};

export function fontOptions(locale) {
  const fonts = (isSupportedLocale(locale) && byScript[locale]) || ["inter", "serif"];
  return ["default", ...fonts, "system"].map(id => ({
    id, name: families[id]?.[0], stack: families[id]?.[1],
  }));
}

const key = (locale) => "xrouter.font." + locale;
const session = new Map();

export function readFont(locale) {
  let saved = session.get(locale);
  if (!saved && typeof window !== "undefined") {
    try { saved = window.localStorage.getItem(key(locale)); } catch { /* Storage blocked */ }
  }
  return fontOptions(locale).find(option => option.id === saved)?.id || "default";
}

export function applyTypography(locale) {
  const root = document.documentElement;
  root.lang = locale;
  root.dir = directionFor(locale);
  const id = readFont(locale);
  if (id === "default") root.style.removeProperty("--xr-font");
  else root.style.setProperty("--xr-font", families[id][1]);
  return id;
}

export function saveFont(locale, id) {
  if (!isSupportedLocale(locale) || !fontOptions(locale).some(font => font.id === id)) return;
  try {
    if (id === "default") window.localStorage.removeItem(key(locale));
    else window.localStorage.setItem(key(locale), id);
    session.delete(locale);
  } catch {
    session.set(locale, id);
  }
  return applyTypography(locale);
}
