import { PHOTO } from "./assets.js";

export const WHATSAPP = "94766720274"; // your number with country code, digits only
export const CUR = "$";
export const CATS = ["All", "Front Office", "Food & Beverage", "Kitchen", "Housekeeping & Spa", "Management"];
const DEPT = { 11: CATS[1], 12: CATS[1], 17: CATS[1], 18: CATS[1], 14: CATS[2], 19: CATS[2], 13: CATS[3], 21: CATS[3], 15: CATS[4], 20: CATS[4], 16: CATS[5], 22: CATS[5] };
const TOPS = ["S", "M", "L", "XL", "XXL"], WAIST = ["30", "32", "34", "36", "38"], MTM = ["Made to measure"];
const P = (id, name, cat, price, gsm, weave, fit, kind, colors, sizes) => ({ id, name, cat, price, gsm, weave, fit, kind, colors, sizes });
const white = ["White", "#EDEBE6"], navy = ["Navy", "#1F2A44"], char = ["Charcoal", "#3A3A40"], sky = ["Sky", "#9DB9D5"], khaki = ["Khaki", "#A8906A"], wine = ["Wine", "#6B2232"], olive = ["Olive", "#59603F"], black = ["Black", "#18181B"];
const FITS = ["Slim", "Classic", "Relaxed"];
const U = (id, name, price, gsm, weave, fit, img, colors, sizes = TOPS) => ({ ...P(id, name, DEPT[id], price, gsm, weave, fit, "", colors, sizes), img, fits: FITS });
export const PRODUCTS = [
  U(17, "Guest relations blazer set", 155, 270, "Poly-wool hopsack (55/45)", "Slim", PHOTO.guest, [["Terracotta with navy trim", "#B56A5A"], navy, black]),
  U(18, "Doorman and concierge coat", 260, 360, "Wool-blend melton (70/30)", "Classic", PHOTO.doorman, [["Royal navy with gold braid", "#16204A"], black, wine]),
  U(19, "Sommelier and captain vest set", 98, 250, "Poly-viscose suiting (65/35)", "Slim", PHOTO.sommelier, [wine, black, navy]),
  U(20, "Spa therapist linen wrap set", 92, 185, "Linen-cotton plain weave (55/45)", "Relaxed", PHOTO.spa, [["Oatmeal", "#D8CDB8"], white, olive]),
  U(21, "Pastry chef and baker set", 76, 215, "Cotton-poly chambray (60/40)", "Relaxed", PHOTO.pastry, [["Cool grey", "#9A9DA1"], white, char]),
  U(22, "Banquet supervisor three-piece suit", 265, 280, "Wool-blend twill (60/40)", "Classic", PHOTO.banquet, [["Olive", "#4A5136"], char, navy], [...TOPS, ...MTM]),
  U(11, "Women’s reception blazer set", 135, 265, "Poly-viscose stretch twill (65/33/2)", "Slim", PHOTO.reception, [["Navy with burgundy trim", "#1F2A44"], char, black]),
  U(12, "Bellboy and concierge heritage jacket", 165, 320, "Poly-wool gabardine (55/45)", "Classic", PHOTO.bellboy, [["Forest and burgundy", "linear-gradient(135deg,#1F4D3A 50%,#6B2232 50%)"], navy, black]),
  U(13, "Executive chef coat and apron set", 72, 230, "Poly-cotton drill (65/35)", "Classic", PHOTO.chef, [white, black, char]),
  U(14, "Waiter vest and apron set", 85, 240, "Poly-viscose suiting (70/30)", "Slim", PHOTO.waiter, [char, black, wine]),
  U(15, "Housekeeping tunic and trouser set", 58, 200, "Poly-cotton poplin (65/35)", "Relaxed", PHOTO.housekeeping, [["Slate blue", "#2F4A5E"], olive, wine]),
  U(16, "Hotel manager three-piece suit", 240, 270, "Poly-wool worsted (55/45)", "Classic", PHOTO.manager, [char, navy, black], [...TOPS, ...MTM]),
];
export const CHART = [["S", 38, 32, 17, 24], ["M", 40, 34, 17.5, 24.5], ["L", 42, 36, 18, 25], ["XL", 44, 38, 18.5, 25.5], ["XXL", 46, 40, 19, 26]];
export const WEAR = ["Front desk blazers", "Waiter shirts", "Chef coats", "Housekeeping tunics", "Trousers", "Aprons", "Security uniforms", "Corporate suits"];
