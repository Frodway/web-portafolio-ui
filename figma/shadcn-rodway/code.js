// shadcn · Rodway — genera en el archivo abierto de Figma:
//   1. Variables: colección "shadcn · color" (modos Light / Dark), "shadcn · radius" y "shadcn · spacing"
//   2. Estilos de texto "shadcn/…"
//   3. Páginas: Fundamentos, Componentes (enlazados a variables) y Ejemplo (panel claro y oscuro)
// Volver a ejecutarlo borra y regenera solo lo que este plugin creó (nombres con prefijo "shadcn").

// ───────────────────────── Tema ─────────────────────────
// Valores del tema Neutral de shadcn/ui v4 convertidos de OKLCH a HEX.
// Para usar tu preset exacto, reemplaza estos valores por los de tu globals.css.
const COLORS = {
  // nombre:                 [light,       dark]
  "background":              ["#FFFFFF",   "#0A0A0A"],
  "foreground":              ["#0A0A0A",   "#FAFAFA"],
  "card":                    ["#FFFFFF",   "#171717"],
  "card-foreground":         ["#0A0A0A",   "#FAFAFA"],
  "popover":                 ["#FFFFFF",   "#171717"],
  "popover-foreground":      ["#0A0A0A",   "#FAFAFA"],
  "primary":                 ["#171717",   "#E5E5E5"],
  "primary-foreground":      ["#FAFAFA",   "#171717"],
  "secondary":               ["#F5F5F5",   "#262626"],
  "secondary-foreground":    ["#171717",   "#FAFAFA"],
  "muted":                   ["#F5F5F5",   "#262626"],
  "muted-foreground":        ["#737373",   "#A1A1A1"],
  "accent":                  ["#F5F5F5",   "#262626"],
  "accent-foreground":       ["#171717",   "#FAFAFA"],
  "destructive":             ["#E7000B",   "#FF6467"],
  "destructive-foreground":  ["#FFFFFF",   "#FFFFFF"],
  "border":                  ["#E5E5E5",   "#FFFFFF1A"],
  "input":                   ["#E5E5E5",   "#FFFFFF26"],
  "ring":                    ["#A1A1A1",   "#737373"],
  "chart/chart-1":           ["#F54A00",   "#1447E6"],
  "chart/chart-2":           ["#009689",   "#00BC7D"],
  "chart/chart-3":           ["#104E64",   "#FE9A00"],
  "chart/chart-4":           ["#FFB900",   "#AD46FF"],
  "chart/chart-5":           ["#FE9A00",   "#FF2056"],
  "sidebar/sidebar":                    ["#FAFAFA", "#171717"],
  "sidebar/sidebar-foreground":         ["#0A0A0A", "#FAFAFA"],
  "sidebar/sidebar-primary":            ["#171717", "#1447E6"],
  "sidebar/sidebar-primary-foreground": ["#FAFAFA", "#FAFAFA"],
  "sidebar/sidebar-accent":             ["#F5F5F5", "#262626"],
  "sidebar/sidebar-accent-foreground":  ["#171717", "#FAFAFA"],
  "sidebar/sidebar-border":             ["#E5E5E5", "#FFFFFF1A"],
  "sidebar/sidebar-ring":               ["#A1A1A1", "#737373"],
  // Extensión del portafolio: estados de cada nodo
  "status/implementado":     ["#15803D",   "#4ADE80"],
  "status/implementado-bg":  ["#DCFCE7",   "#12291B"],
  "status/validado":         ["#1D4ED8",   "#60A5FA"],
  "status/validado-bg":      ["#DBEAFE",   "#111F33"],
  "status/consolidacion":    ["#A16207",   "#FBBF24"],
  "status/consolidacion-bg": ["#FEF3C7",   "#2B2108"],
  "status/concepto":         ["#6D28D9",   "#C4B5FD"],
  "status/concepto-bg":      ["#EDE9FE",   "#221C36"],
};

const RADIUS = { "radius": 10, "radius-sm": 6, "radius-md": 8, "radius-lg": 10, "radius-xl": 14, "radius-full": 9999 };
const SPACING = { "0": 0, "0.5": 2, "1": 4, "1.5": 6, "2": 8, "3": 12, "4": 16, "5": 20, "6": 24, "8": 32, "10": 40, "12": 48, "16": 64 };

const TEXT_SIZES = { // nombre: [tamaño, interlineado]
  "text-xs": [12, 16], "text-sm": [14, 20], "text-base": [16, 24], "text-lg": [18, 28],
  "text-xl": [20, 28], "text-2xl": [24, 32], "text-3xl": [30, 36], "text-4xl": [36, 40],
};
const WEIGHTS = ["Regular", "Medium", "SemiBold"];

// ───────────────────────── Utilidades ─────────────────────────
const V = {};          // nombre → variable
const S = {};          // nombre → estilo de texto
const F = { sans: {}, mono: {} };
let colorCol, radiusCol, LIGHT, DARK;
let SINGLE = false; // true cuando el plan de Figma solo permite 1 modo por colección

function hex(h) {
  h = h.replace("#", "");
  return {
    r: parseInt(h.slice(0, 2), 16) / 255,
    g: parseInt(h.slice(2, 4), 16) / 255,
    b: parseInt(h.slice(4, 6), 16) / 255,
    a: h.length >= 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1,
  };
}

function fill(name, opacity) {
  const p = figma.variables.setBoundVariableForPaint({ type: "SOLID", color: { r: 0, g: 0, b: 0 } }, "color", V[name]);
  if (opacity !== undefined) return Object.assign({}, p, { opacity });
  return p;
}

function radius(node, name) {
  for (const k of ["topLeftRadius", "topRightRadius", "bottomLeftRadius", "bottomRightRadius"]) {
    node.setBoundVariable(k, V[name]);
  }
}

function stroke(node, name, weight) {
  node.strokes = [fill(name)];
  node.strokeWeight = weight || 1;
  node.strokeAlign = "INSIDE";
}

function setMode(node, mode) {
  if (!mode || SINGLE) return;
  try { node.setExplicitVariableModeForCollection(colorCol, mode); }
  catch (e) { node.setExplicitVariableModeForCollection(colorCol.id, mode); }
}

// Marco con auto layout
function box(name, o) {
  o = o || {};
  const f = o.component ? figma.createComponent() : figma.createFrame();
  f.name = name;
  f.layoutMode = o.dir || "HORIZONTAL";
  f.primaryAxisSizingMode = "AUTO";
  f.counterAxisSizingMode = "AUTO";
  f.paddingLeft = f.paddingRight = o.px || 0;
  f.paddingTop = f.paddingBottom = o.py || 0;
  f.itemSpacing = o.gap || 0;
  f.primaryAxisAlignItems = o.justify || "MIN";
  f.counterAxisAlignItems = o.align || "CENTER";
  f.fills = o.bg ? [fill(o.bg, o.bgOpacity)] : [];
  f.clipsContent = false;
  if (o.h) { f.counterAxisSizingMode = "FIXED"; f.resize(Math.max(f.width, 1), o.h); f.primaryAxisSizingMode = "AUTO"; }
  if (o.w) { f.primaryAxisSizingMode = "FIXED"; f.resize(o.w, Math.max(f.height, 1)); }
  if (o.radius) radius(f, o.radius);
  if (o.stroke) stroke(f, o.stroke, o.strokeWeight);
  return f;
}

function fixedWidth(node, w) {
  if (node.layoutMode === "VERTICAL") { node.counterAxisSizingMode = "FIXED"; }
  else { node.primaryAxisSizingMode = "FIXED"; }
  node.resize(w, node.height);
}

async function text(chars, style, color, o) {
  o = o || {};
  const t = figma.createText();
  const st = S[style];
  t.fontName = st.fontName;
  t.characters = chars;
  await t.setTextStyleIdAsync(st.id);
  t.fills = [fill(color || "foreground")];
  if (o.underline) t.textDecoration = "UNDERLINE";
  if (o.name) t.name = o.name;
  return t;
}

async function pickFont(families, styles) {
  const all = await figma.listAvailableFontsAsync();
  for (const fam of families) {
    for (const st of styles) {
      const hit = all.find((f) => f.fontName.family === fam && f.fontName.style === st);
      if (hit) { await figma.loadFontAsync(hit.fontName); return hit.fontName; }
    }
  }
  const fallback = { family: "Inter", style: "Regular" };
  await figma.loadFontAsync(fallback);
  return fallback;
}

const STYLE_NAMES = { Regular: ["Regular"], Medium: ["Medium"], SemiBold: ["SemiBold", "Semi Bold"] };

// Propiedad de texto en un component set → enlazada a la capa de cada variante
function bindTextProp(set, propName, defaultValue, layerName) {
  const key = set.addComponentProperty(propName, "TEXT", defaultValue);
  for (const variant of set.children) {
    const layer = variant.findOne((n) => n.type === "TEXT" && n.name === layerName);
    if (layer) layer.componentPropertyReferences = { characters: key };
  }
  return key;
}

function propKey(componentOrSet, propName) {
  const defs = componentOrSet.componentPropertyDefinitions;
  return Object.keys(defs).find((k) => k.split("#")[0] === propName);
}

function variant(set, props) {
  const name = Object.entries(props).map(([k, v]) => k + "=" + v).join(", ");
  return set.children.find((c) => c.name === name);
}

async function instance(set, props, texts) {
  const inst = variant(set, props).createInstance();
  if (texts) {
    const p = {};
    for (const [k, v] of Object.entries(texts)) p[propKey(set, k)] = v;
    inst.setProperties(p);
  }
  return inst;
}

function arrange(set, width) {
  set.layoutMode = "HORIZONTAL";
  set.layoutWrap = "WRAP";
  set.itemSpacing = 16;
  set.counterAxisSpacing = 16;
  set.paddingLeft = set.paddingRight = set.paddingTop = set.paddingBottom = 24;
  set.primaryAxisSizingMode = "FIXED";
  set.counterAxisSizingMode = "AUTO";
  set.counterAxisAlignItems = "CENTER";
  set.resize(width, set.height);
  set.fills = [fill("background")];
  radius(set, "radius-lg");
}

// ───────────────────────── 0. Limpieza ─────────────────────────
async function cleanup() {
  for (const c of await figma.variables.getLocalVariableCollectionsAsync()) {
    if (c.name.startsWith("shadcn")) c.remove();
  }
  for (const s of await figma.getLocalTextStylesAsync()) {
    if (s.name.startsWith("shadcn/")) s.remove();
  }
  const keep = figma.root.children.find((p) => !p.name.startsWith("shadcn ·"));
  if (!keep) throw new Error("Abre el plugin desde una página que no empiece con «shadcn ·».");
  if (figma.currentPage.name.startsWith("shadcn ·")) await figma.setCurrentPageAsync(keep);
  for (const p of [...figma.root.children]) {
    if (p.name.startsWith("shadcn ·")) p.remove();
  }
}

// ───────────────────────── 1. Variables ─────────────────────────
function buildVariables() {
  colorCol = figma.variables.createVariableCollection("shadcn · color");
  LIGHT = colorCol.modes[0].modeId;
  colorCol.renameMode(LIGHT, "Light");
  try {
    DARK = colorCol.addMode("Dark");
  } catch (e) {
    // Plan gratuito de Figma: 1 modo por colección. Se usa solo el tema oscuro.
    SINGLE = true;
    DARK = LIGHT;
    LIGHT = null;
    colorCol.renameMode(DARK, "Dark");
  }
  for (const [name, [l, d]] of Object.entries(COLORS)) {
    const v = figma.variables.createVariable(name, colorCol, "COLOR");
    if (LIGHT) v.setValueForMode(LIGHT, hex(l));
    v.setValueForMode(DARK, hex(d));
    v.setVariableCodeSyntax("WEB", "var(--" + name.split("/").pop() + ")");
    V[name.split("/").pop()] = v;
  }

  radiusCol = figma.variables.createVariableCollection("shadcn · radius");
  const rm = radiusCol.modes[0].modeId;
  radiusCol.renameMode(rm, "Default");
  for (const [name, val] of Object.entries(RADIUS)) {
    const v = figma.variables.createVariable(name, radiusCol, "FLOAT");
    v.setValueForMode(rm, val);
    v.scopes = ["CORNER_RADIUS"];
    v.setVariableCodeSyntax("WEB", "var(--" + name + ")");
    V[name] = v;
  }

  const spCol = figma.variables.createVariableCollection("shadcn · spacing");
  const sm = spCol.modes[0].modeId;
  spCol.renameMode(sm, "Default");
  for (const [name, val] of Object.entries(SPACING)) {
    const v = figma.variables.createVariable("space-" + name.replace(".", "_"), spCol, "FLOAT");
    v.setValueForMode(sm, val);
    v.scopes = ["GAP", "WIDTH_HEIGHT"];
    v.setVariableCodeSyntax("WEB", "calc(var(--spacing) * " + name + ")");
  }
}

// ───────────────────────── 2. Tipografía ─────────────────────────
async function buildTextStyles() {
  for (const w of WEIGHTS) {
    F.sans[w] = await pickFont(["Geist", "Inter"], STYLE_NAMES[w]);
  }
  F.mono.Regular = await pickFont(["Geist Mono", "JetBrains Mono", "Roboto Mono", "Inter"], ["Regular"]);

  for (const [name, [size, lh]] of Object.entries(TEXT_SIZES)) {
    for (const w of WEIGHTS) {
      const s = figma.createTextStyle();
      s.name = "shadcn/" + name + "/" + w.toLowerCase();
      s.fontName = F.sans[w];
      s.fontSize = size;
      s.lineHeight = { value: lh, unit: "PIXELS" };
      if (size >= 24) s.letterSpacing = { value: -2, unit: "PERCENT" };
      S[name + "/" + w.toLowerCase()] = s;
    }
  }
  for (const [name, [size, lh]] of Object.entries({ "mono-xs": [12, 16], "mono-sm": [13, 20] })) {
    const s = figma.createTextStyle();
    s.name = "shadcn/" + name;
    s.fontName = F.mono.Regular;
    s.fontSize = size;
    s.lineHeight = { value: lh, unit: "PIXELS" };
    S[name] = s;
  }
}

// ───────────────────────── 3. Componentes ─────────────────────────
const C = {}; // component sets

async function buildButton() {
  const variants = {
    default:     { bg: "primary",   fg: "primary-foreground" },
    secondary:   { bg: "secondary", fg: "secondary-foreground" },
    outline:     { bg: "background", fg: "foreground", stroke: "border" },
    ghost:       { fg: "foreground" },
    destructive: { bg: "destructive", fg: "destructive-foreground" },
    link:        { fg: "primary", underline: true },
  };
  const sizes = { sm: { h: 32, px: 12, gap: 6 }, default: { h: 36, px: 16, gap: 8 }, lg: { h: 40, px: 24, gap: 8 } };
  const comps = [];
  for (const [vn, v] of Object.entries(variants)) {
    for (const [sn, s] of Object.entries(sizes)) {
      for (const state of ["default", "hover", "disabled"]) {
        const c = box("variant=" + vn + ", size=" + sn + ", state=" + state, {
          component: true, h: s.h, px: s.px, gap: s.gap, justify: "CENTER",
          bg: v.bg, stroke: v.stroke, radius: "radius-md",
        });
        if (state === "hover") {
          if (vn === "ghost" || vn === "outline") c.fills = [fill("accent")];
          else if (v.bg) c.fills = [fill(v.bg, 0.9)];
        }
        if (state === "disabled") c.opacity = 0.5;
        const label = await text("Button", "text-sm/medium", (state === "hover" && (vn === "ghost" || vn === "outline")) ? "accent-foreground" : v.fg,
          { name: "label", underline: v.underline && state === "hover" });
        c.appendChild(label);
        comps.push(c);
      }
    }
  }
  const set = figma.combineAsVariants(comps, figma.currentPage);
  set.name = "Button";
  bindTextProp(set, "Label", "Button", "label");
  set.description = "shadcn/ui Button. Variantes, tamaños y estados enlazados a variables.";
  arrange(set, 1080);
  return set;
}

async function buildBadge() {
  const variants = {
    default:     { bg: "primary", fg: "primary-foreground" },
    secondary:   { bg: "secondary", fg: "secondary-foreground" },
    destructive: { bg: "destructive", fg: "destructive-foreground" },
    outline:     { fg: "foreground", stroke: "border" },
  };
  const comps = [];
  for (const [vn, v] of Object.entries(variants)) {
    const c = box("variant=" + vn, { component: true, px: 8, py: 2, gap: 4, bg: v.bg, stroke: v.stroke, radius: "radius-md" });
    c.appendChild(await text("Badge", "text-xs/medium", v.fg, { name: "label" }));
    comps.push(c);
  }
  const set = figma.combineAsVariants(comps, figma.currentPage);
  set.name = "Badge";
  bindTextProp(set, "Label", "Badge", "label");
  arrange(set, 480);
  return set;
}

async function buildStatus() {
  const states = {
    implementado:  ["implementado", "implementado-bg", "Implementado"],
    validado:      ["validado", "validado-bg", "Validado"],
    consolidacion: ["consolidacion", "consolidacion-bg", "En consolidación"],
    proxima:       ["muted-foreground", null, "Próxima etapa"],
    concepto:      ["concepto", "concepto-bg", "Concepto"],
    confidencial:  ["foreground", "muted", "Confidencial"],
  };
  const comps = [];
  for (const [sn, [fg, bg, label]] of Object.entries(states)) {
    const c = box("estado=" + sn, { component: true, px: 8, h: 22, gap: 6, bg: bg, radius: "radius-sm" });
    if (sn === "proxima") { stroke(c, "muted-foreground"); c.dashPattern = [3, 2]; }
    if (sn === "confidencial") stroke(c, "border");
    const dot = figma.createEllipse();
    dot.name = "dot"; dot.resize(6, 6);
    if (sn === "proxima") { dot.fills = []; stroke(dot, fg); } else dot.fills = [fill(fg)];
    c.appendChild(dot);
    c.appendChild(await text(label, "mono-xs", fg, { name: "label" }));
    comps.push(c);
  }
  const set = figma.combineAsVariants(comps, figma.currentPage);
  set.name = "Status pill";
  set.description = "Extensión del portafolio: estado de cada nodo del sistema.";
  arrange(set, 720);
  return set;
}

async function buildInput() {
  const comps = [];
  for (const state of ["default", "focus", "disabled"]) {
    const c = box("state=" + state, { component: true, w: 280, h: 36, px: 12, radius: "radius-md" });
    stroke(c, state === "focus" ? "ring" : "input", state === "focus" ? 2 : 1);
    if (state === "disabled") c.opacity = 0.5;
    c.appendChild(await text("Placeholder", "text-sm/regular", "muted-foreground", { name: "placeholder" }));
    comps.push(c);
  }
  const set = figma.combineAsVariants(comps, figma.currentPage);
  set.name = "Input";
  bindTextProp(set, "Placeholder", "Placeholder", "placeholder");
  arrange(set, 960);
  return set;
}

async function buildSwitch() {
  const comps = [];
  for (const checked of ["true", "false"]) {
    const on = checked === "true";
    const c = box("checked=" + checked, { component: true, w: 32, h: 18, px: 1, bg: on ? "primary" : "input", justify: on ? "MAX" : "MIN" });
    c.cornerRadius = 9999;
    const thumb = figma.createEllipse();
    thumb.name = "thumb"; thumb.resize(16, 16);
    thumb.fills = [fill(on ? "primary-foreground" : "background")];
    c.appendChild(thumb);
    comps.push(c);
  }
  const set = figma.combineAsVariants(comps, figma.currentPage);
  set.name = "Switch";
  arrange(set, 240);
  return set;
}

async function buildCheckbox() {
  const comps = [];
  for (const checked of ["true", "false"]) {
    const on = checked === "true";
    const c = box("checked=" + checked, { component: true, w: 16, h: 16, justify: "CENTER", bg: on ? "primary" : null, radius: "radius-sm" });
    if (!on) stroke(c, "input");
    if (on) {
      const check = figma.createVector();
      check.name = "check";
      check.vectorPaths = [{ windingRule: "NONE", data: "M 2 6 L 5 9 L 10 3" }];
      check.resize(12, 12);
      check.fills = [];
      check.strokes = [fill("primary-foreground")];
      check.strokeWeight = 1.5;
      check.strokeCap = "ROUND";
      check.strokeJoin = "ROUND";
      c.appendChild(check);
    }
    comps.push(c);
  }
  const set = figma.combineAsVariants(comps, figma.currentPage);
  set.name = "Checkbox";
  arrange(set, 240);
  return set;
}

async function buildTabs() {
  const comps = [];
  for (const state of ["active", "inactive"]) {
    const on = state === "active";
    const c = box("state=" + state, { component: true, h: 29, px: 8, gap: 6, justify: "CENTER", bg: on ? "background" : null, radius: "radius-md" });
    if (on) {
      stroke(c, "border");
      c.effects = [{ type: "DROP_SHADOW", color: { r: 0, g: 0, b: 0, a: 0.06 }, offset: { x: 0, y: 1 }, radius: 2, spread: 0, visible: true, blendMode: "NORMAL" }];
    }
    c.appendChild(await text("Tab", "text-sm/medium", on ? "foreground" : "muted-foreground", { name: "label" }));
    comps.push(c);
  }
  const set = figma.combineAsVariants(comps, figma.currentPage);
  set.name = "Tabs/Trigger";
  bindTextProp(set, "Label", "Tab", "label");
  arrange(set, 320);
  return set;
}

async function buildTabsList(labels, activeIndex) {
  const list = box("Tabs", { h: 36, px: 3, gap: 0, bg: "muted", radius: "radius-lg" });
  for (let i = 0; i < labels.length; i++) {
    list.appendChild(await instance(C.tabs, { state: i === activeIndex ? "active" : "inactive" }, { Label: labels[i] }));
  }
  return list;
}

async function buildSettingRow() {
  const c = box("Setting row", { component: true, w: 400, py: 8, justify: "SPACE_BETWEEN" });
  c.appendChild(await text("Ajuste", "text-sm/medium", "foreground", { name: "label" }));
  c.appendChild(await instance(C.switch, { checked: "false" }));
  const key = c.addComponentProperty("Label", "TEXT", "Ajuste");
  c.findOne((n) => n.name === "label").componentPropertyReferences = { characters: key };
  return c;
}

async function buildCard() {
  const c = box("Card", { component: true, dir: "VERTICAL", w: 360, py: 24, gap: 24, align: "MIN", bg: "card", stroke: "border", radius: "radius-xl" });
  const header = box("CardHeader", { dir: "VERTICAL", px: 24, gap: 6, align: "MIN" });
  header.appendChild(await text("Título de la card", "text-base/semibold", "card-foreground", { name: "title" }));
  header.appendChild(await text("Descripción breve de la card.", "text-sm/regular", "muted-foreground", { name: "description" }));
  const content = box("CardContent", { dir: "VERTICAL", px: 24, gap: 8, align: "MIN" });
  content.appendChild(await text("Contenido", "text-sm/regular", "card-foreground", { name: "content" }));
  const footer = box("CardFooter", { px: 24, gap: 8 });
  footer.appendChild(await instance(C.button, { variant: "outline", size: "default", state: "default" }, { Label: "Cancelar" }));
  footer.appendChild(await instance(C.button, { variant: "default", size: "default", state: "default" }, { Label: "Guardar" }));
  for (const part of [header, content, footer]) { c.appendChild(part); part.layoutAlign = "STRETCH"; }
  for (const [prop, layer, def] of [["Title", "title", "Título de la card"], ["Description", "description", "Descripción breve de la card."], ["Content", "content", "Contenido"]]) {
    const key = c.addComponentProperty(prop, "TEXT", def);
    c.findOne((n) => n.name === layer).componentPropertyReferences = { characters: key };
  }
  return c;
}

// ───────────────────────── 4. Páginas ─────────────────────────
async function label(parent, chars) {
  parent.appendChild(await text(chars, "text-xl/semibold", "foreground"));
}

async function foundationsPage(page) {
  const root = box("Fundamentos", { dir: "HORIZONTAL", gap: 40, align: "MIN" });
  for (const [modeName, mode] of [["Light", LIGHT], ["Dark", DARK]].filter((m) => m[1])) {
    const col = box("Color · " + modeName, { dir: "VERTICAL", px: 32, py: 32, gap: 12, align: "MIN", bg: "background", stroke: "border", radius: "radius-xl" });
    setMode(col, mode);
    col.appendChild(await text("Color · " + modeName, "text-2xl/semibold", "foreground"));
    for (const name of Object.keys(COLORS)) {
      const key = name.split("/").pop();
      const row = box(key, { gap: 12 });
      const sw = figma.createRectangle();
      sw.resize(40, 40);
      sw.fills = [fill(key)];
      stroke(sw, "border");
      radius(sw, "radius-md");
      row.appendChild(sw);
      const meta = box("meta", { dir: "VERTICAL", align: "MIN" });
      meta.appendChild(await text(key, "text-sm/medium", "foreground"));
      meta.appendChild(await text("var(--" + key + ")", "mono-xs", "muted-foreground"));
      row.appendChild(meta);
      col.appendChild(row);
    }
    root.appendChild(col);
  }
  const type = box("Tipografía", { dir: "VERTICAL", px: 32, py: 32, gap: 16, align: "MIN", bg: "background", stroke: "border", radius: "radius-xl" });
  type.appendChild(await text("Tipografía", "text-2xl/semibold", "foreground"));
  for (const name of Object.keys(TEXT_SIZES).reverse()) {
    type.appendChild(await text(name + " · Diseño en la intersección entre interfaz y sistema", name + "/medium", "foreground"));
  }
  type.appendChild(await text("mono-sm · npx shadcn@latest add button", "mono-sm", "muted-foreground"));
  const radii = box("Radius", { gap: 16, align: "MAX" });
  for (const r of ["radius-sm", "radius-md", "radius-lg", "radius-xl"]) {
    const item = box(r, { dir: "VERTICAL", gap: 6 });
    const sq = figma.createRectangle();
    sq.resize(64, 64); sq.fills = [fill("muted")]; stroke(sq, "border"); radius(sq, r);
    item.appendChild(sq);
    item.appendChild(await text(r, "mono-xs", "muted-foreground"));
    radii.appendChild(item);
  }
  type.appendChild(radii);
  root.appendChild(type);
  page.appendChild(root);
}

async function componentsPage(page) {
  const root = box("Componentes", { dir: "VERTICAL", px: 48, py: 48, gap: 20, align: "MIN", bg: "background" });
  setMode(root, DARK);
  root.appendChild(await text("Componentes · shadcn/ui", "text-3xl/semibold", "foreground"));
  root.appendChild(await text(SINGLE ? "Tema Dark (tu plan de Figma permite un solo modo)." : "Modo Dark aplicado al marco. Cambia el modo en Layer › Appearance para ver Light.", "text-sm/regular", "muted-foreground"));

  C.button = await buildButton();
  C.badge = await buildBadge();
  C.status = await buildStatus();
  C.input = await buildInput();
  C.switch = await buildSwitch();
  C.checkbox = await buildCheckbox();
  C.tabs = await buildTabs();
  C.settingRow = await buildSettingRow();
  C.card = await buildCard();

  for (const [title, node] of [["Button", C.button], ["Badge", C.badge], ["Status pill", C.status], ["Input", C.input],
    ["Switch", C.switch], ["Checkbox", C.checkbox], ["Tabs / Trigger", C.tabs], ["Setting row", C.settingRow], ["Card", C.card]]) {
    await label(root, title);
    root.appendChild(node);
  }
  page.appendChild(root);
}

// Panel de ejemplo inspirado en la referencia: el configurador de la portada del portafolio
async function examplePanel(mode, modeName) {
  const p = box("Panel · " + modeName, { dir: "VERTICAL", w: 440, align: "MIN", bg: "popover", stroke: "border", radius: "radius-xl" });
  setMode(p, mode);

  const head = box("header", { px: 16, py: 16, justify: "SPACE_BETWEEN" });
  head.appendChild(await buildTabsList(["Proyecto", "Perfil", "Tema"], 0));
  head.appendChild(await text("×", "text-sm/regular", "muted-foreground"));
  p.appendChild(head); head.layoutAlign = "STRETCH";

  const sep = () => { const r = figma.createRectangle(); r.resize(440, 1); r.fills = [fill("border")]; r.name = "separator"; return r; };
  p.appendChild(sep());

  const sec = box("caso", { dir: "VERTICAL", px: 16, py: 16, gap: 10, align: "MIN" });
  sec.appendChild(await text("Caso", "text-sm/medium", "foreground"));
  const grid = box("opciones", { gap: 8 });
  const opts = [["PRJ-01 · Cerebro Arena", "secondary"], ["PRJ-02 · Gobernanza", "outline"], ["PRJ-03 · Municipal", "outline"]];
  for (const [l, v] of opts) grid.appendChild(await instance(C.button, { variant: v, size: "sm", state: "default" }, { Label: l }));
  sec.appendChild(grid);
  sec.appendChild(await text("Lente", "text-sm/medium", "foreground"));
  const lens = box("lente", { gap: 8 });
  lens.appendChild(await instance(C.button, { variant: "secondary", size: "sm", state: "default" }, { Label: "Diseño" }));
  lens.appendChild(await instance(C.button, { variant: "outline", size: "sm", state: "default" }, { Label: "Sistema" }));
  lens.appendChild(await instance(C.button, { variant: "outline", size: "sm", state: "default" }, { Label: "Evidencia" }));
  lens.appendChild(await instance(C.status, { estado: "validado" }));
  sec.appendChild(lens);
  p.appendChild(sec); sec.layoutAlign = "STRETCH";
  p.appendChild(sep());

  const rows = box("ajustes", { dir: "VERTICAL", px: 16, py: 8, align: "MIN" });
  for (const l of ["Mostrar IDs de nodo", "Mostrar estados", "Lectura rápida"]) {
    const r = C.settingRow.createInstance();
    r.setProperties({ [propKey(C.settingRow, "Label")]: l });
    rows.appendChild(r);
  }
  p.appendChild(rows); rows.layoutAlign = "STRETCH";
  p.appendChild(sep());

  const out = box("salida", { dir: "VERTICAL", px: 16, py: 16, gap: 12, align: "MIN" });
  const code = box("code", { dir: "VERTICAL", px: 12, py: 12, gap: 10, align: "MIN", bg: "muted", bgOpacity: 0.5, stroke: "border", radius: "radius-md" });
  code.appendChild(await buildTabsList(["Resumen", "Comando"], 1));
  code.appendChild(await text("rodway open prj-01 --lente diseño\n  --ids --estados", "mono-sm", "foreground"));
  out.appendChild(code); code.layoutAlign = "STRETCH";
  const cta = await instance(C.button, { variant: "default", size: "default", state: "default" }, { Label: "Abrir caso" });
  out.appendChild(cta); cta.layoutAlign = "STRETCH";
  p.appendChild(out); out.layoutAlign = "STRETCH";
  return p;
}

async function examplePage(page) {
  const root = box("Ejemplo", { gap: 48, align: "MIN" });
  root.appendChild(await examplePanel(DARK, "Dark"));
  if (LIGHT) root.appendChild(await examplePanel(LIGHT, "Light"));
  page.appendChild(root);
}

// ───────────────────────── Ejecutar ─────────────────────────
async function main() {
  await cleanup();
  buildVariables();
  await buildTextStyles();

  const pFound = figma.createPage(); pFound.name = "shadcn · Fundamentos";
  const pComp = figma.createPage(); pComp.name = "shadcn · Componentes";
  const pEx = figma.createPage(); pEx.name = "shadcn · Ejemplo";

  await figma.setCurrentPageAsync(pComp);
  await componentsPage(pComp);
  await figma.setCurrentPageAsync(pFound);
  await foundationsPage(pFound);
  await figma.setCurrentPageAsync(pEx);
  await examplePage(pEx);

  await figma.setCurrentPageAsync(pComp);
  figma.viewport.scrollAndZoomIntoView(pComp.children);
  figma.closePlugin("Listo: " + Object.keys(C).length + " componentes creados." + (SINGLE ? " Tu plan permite 1 modo: se creó solo el tema Dark." : " Modos Light y Dark."));
}

main().catch((e) => {
  console.error(e);
  figma.closePlugin("Error: " + (e && e.message ? e.message : e));
});
