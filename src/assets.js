// Files live in public/media
const base = import.meta.env.BASE_URL + "media/";

export const LOGO = base + "logo.png";
export const VIDEO = base + "hero.mp4";
export const ANIM = base + "hero.webp"; // shows where video is blocked
export const PHOTO = Object.fromEntries(
  ["guest", "doorman", "sommelier", "spa", "pastry", "banquet", "reception", "bellboy", "chef", "waiter", "housekeeping", "manager"].map((k) => [k, `${base}uniform-${k}.jpg`])
);
