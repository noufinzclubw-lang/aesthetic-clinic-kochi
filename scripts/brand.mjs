// Draws the logo files from clinic.name. Run: npm run brand
import { readFileSync, writeFileSync } from "node:fs";
import opentype from "opentype.js";
import { clinic } from "../src/config/clinic.ts";
const mark = `<path d="M32 60C32 48 32 42 32 35M32 35C22 30 20 17 32 4C44 17 42 30 32 35ZM32 35C20 36 12 28 12 16C19 17 24 20 26 25M32 35C44 36 52 28 52 16C45 17 40 20 38 25M32 50C27 50 23 47 21 42"/>`;
const g = (c, w = 2) => `<g fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${mark}</g>`;
const buf = readFileSync(new URL("../src/fonts/marcellus.ttf", import.meta.url));
const font = opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
let x = 78, d = "";
for (const ch of clinic.name.toUpperCase()) {
  const gl = font.charToGlyph(ch);
  d += gl.getPath(x, 41, 26).toPathData(2);
  x += (gl.advanceWidth / font.unitsPerEm) * 26 + 4.4;
}
const lock = (c) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${Math.ceil(x)} 64" role="img" aria-label="${clinic.name}">${g(c)}<path fill="${c}" d="${d}"/></svg>`;
const out = (p, s) => writeFileSync(new URL("../" + p, import.meta.url), s);
out("public/brand/mark.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${g("#2B1A12")}</svg>`);
out("public/brand/lockup.svg", lock("#2B1A12"));
out("public/brand/lockup-light.svg", lock("#F7F5F3"));
out("src/app/icon.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="${clinic.accent}"/><g transform="translate(6.4 6.4) scale(.8)">${g("#fff", 3.4)}</g></svg>`);
