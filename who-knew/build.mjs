// Builds who-knew/index.html: one self-contained file with fonts and data inlined.
// Run: node who-knew/build.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const src = p => join(here, "src", p);
const b64 = p => readFileSync(src(p)).toString("base64");

const fonts = [
  ["Playfair Display", 900, "fonts/playfair-display-latin-900-normal.woff2"],
  ["Montserrat", 500, "fonts/montserrat-latin-500-normal.woff2"],
  ["Montserrat", 700, "fonts/montserrat-latin-700-normal.woff2"],
  ["Montserrat", 800, "fonts/montserrat-latin-800-normal.woff2"],
].map(([family, weight, file]) =>
  `@font-face{font-family:"${family}";font-style:normal;font-weight:${weight};font-display:swap;src:url(data:font/woff2;base64,${b64(file)}) format("woff2")}`
).join("\n");

const html = readFileSync(src("game.html"), "utf8")
  .replace("/*@FONTS*/", () => fonts)
  .replace("<!--@PEOPLE-->", () => `<script>\n${readFileSync(src("people.js"), "utf8")}\n</script>`);

writeFileSync(join(here, "index.html"), html);
console.log(`Built who-knew/index.html (${(html.length / 1024).toFixed(0)} KB)`);
