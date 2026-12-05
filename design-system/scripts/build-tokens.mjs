#!/usr/bin/env node
// Generuje tokens.css z tokens.json (jedno źródło prawdy).
// Użycie: node design-system/scripts/build-tokens.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const t = JSON.parse(readFileSync(join(root, "tokens.json"), "utf8"));

const themes = t.color.themes.map((th) => th.id);
const [primary] = themes;
const colorFor = (tok, theme) =>
  typeof tok.value === "string" ? tok.value : tok.value[theme] ?? tok.value[primary];

const lines = [];
const out = (s = "") => lines.push(s);

out(`/* ${t.name} — generated from tokens.json. Nie edytuj ręcznie: zmień tokens.json i uruchom scripts/build-tokens.mjs */`);
out();

// Motyw podstawowy (ciemny) w :root, pozostałe pod [data-theme].
for (const theme of themes) {
  const sel = theme === primary
    ? `:root, [data-theme="${theme}"]`
    : `[data-theme="${theme}"]`;
  out(`${sel} {`);
  out(`  color-scheme: ${theme === "light" ? "light" : "dark"};`);
  for (const tok of t.color.tokens) out(`  --${tok.name}: ${colorFor(tok, theme)};`);
  out("}");
  out();
}

out(":root {");
out("  /* Rodziny fontów */");
for (const [k, v] of Object.entries(t.type.families)) out(`  --font-${k}: ${v};`);
for (const fam of ["spacing", "radius", "shadow"]) {
  if (!t[fam]) continue;
  out(`  /* ${fam} */`);
  for (const tok of t[fam].tokens) out(`  --${tok.name}: ${tok.value};`);
}
out("}");
out();

// Style typograficzne jako klasy .t-<nazwa>
out("/* Style tekstu: klasa .t-<nazwa> */");
for (const g of t.type.groups) {
  for (const s of g.styles) {
    const fam = s.family || g.family;
    out(`.t-${s.name} {`);
    out(`  font-family: var(--font-${fam});`);
    out(`  font-size: ${s.fontSize};`);
    out(`  line-height: ${s.lineHeight};`);
    out(`  font-weight: ${s.fontWeight};`);
    if (s.fontStyle) out(`  font-style: ${s.fontStyle};`);
    if (s.letterSpacing) out(`  letter-spacing: ${s.letterSpacing};`);
    if (["eyebrow", "wordmark", "wordmark-sub"].includes(s.name)) out("  text-transform: uppercase;");
    out("}");
  }
}

writeFileSync(join(root, "tokens.css"), lines.join("\n") + "\n");
console.log(`tokens.css: ${t.color.tokens.length} kolorów × ${themes.length} motywy`);
