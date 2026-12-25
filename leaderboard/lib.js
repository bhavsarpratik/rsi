// Shared helpers for the RSI Leaderboard pages (results, company, method, forecast). Paths resolve against this file's folder, leaderboard/.
import { GENERATION_TESTS, GRADES, STAGES, bestGrade } from "./score.js";

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
export const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Chart palette, validated on the #1b1815 surface (dataviz validator, all pairs): orange, blue, aqua.
export const TIER_COLORS = { strong: "#e76624", partial: "#e76624", speculative: "#338ced", adjacent: "#00a888", watch: "#6f655c" };
export const TRAJ_COLORS = { superlinear: "#e76624", linear: "#8a8178", sublinear: "#338ced", unknown: "#4a423b" };
export const PILLAR_COLORS = { loop: "#ff825e", compounding: "#ffac8c", autonomy: "#d9a27c", leverage: "#9c8573", verification: "#7fa6a0" };

export const money = (v) => {
  if (v == null || !Number.isFinite(v)) return "—";
  const a = Math.abs(v);
  if (a >= 1e12) return `$${+(v / 1e12).toFixed(2)}T`;
  if (a >= 1e9) return `$${+(v / 1e9).toFixed(1)}B`;
  if (a >= 1e6) return `$${Math.round(v / 1e6)}M`;
  if (a >= 1e3) return `$${Math.round(v / 1e3)}K`;
  return `$${Math.round(v)}`;
};
export const people = (v) => (v == null ? null : v >= 1000 ? `${(v / 1000).toFixed(v >= 10000 ? 0 : 1).replace(/\.0$/, "")}k people` : `${Math.round(v)} people`);
export const pct = (v, digits = 0) => (v == null || !Number.isFinite(v) ? "—" : `${v >= 0 ? "+" : "−"}${Math.abs(v * 100).toFixed(digits)}%`);
export const fmtDate = (d) => {
  if (!d) return "";
  const [y, m, day] = String(d).split("-");
  const mon = m ? new Date(2000, +m - 1, 1).toLocaleString("en", { month: "short" }) : "";
  return [day ? +day : "", mon, y].filter(Boolean).join(" ");
};

const base = new URL(".", import.meta.url);
export const href = (path) => { const u = new URL(path, base); return u.pathname + u.search + u.hash; };

export async function loadData() {
  const get = (p, required) => fetch(new URL(p, base)).then((r) => {
    if (!r.ok) { if (required) throw new Error(`${p}: ${r.status}`); return null; }
    return r.json();
  }).catch((e) => { if (required) throw e; return null; });
  const [db, exp, forecast, lists] = await Promise.all([
    get("data/companies.json", true), get("data/experiments.json"), get("data/forecast.json"), get("data/lists.json"),
  ]);
  return { db, exp, forecast, lists };
}

// Revenue for display: listed companies report revenue, private ones a run-rate.
export const revenueOf = (c) => c.metrics?.revenue_usd?.value ?? c.metrics?.arr_usd?.value ?? null;
export const capitalOf = (c) => (c.listed ? c.metrics?.market_cap_usd?.value : c.metrics?.funding_usd?.value) ?? null;

// ---------- The loop glyph ----------
function polar(cx, cy, r, deg) {
  const a = ((deg - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
}
export function arcPath(cx, cy, r, a0, a1) {
  const [x0, y0] = polar(cx, cy, r, a0);
  const [x1, y1] = polar(cx, cy, r, a1);
  return `M${x0.toFixed(2)} ${y0.toFixed(2)} A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`;
}
export function loopSVG(company, { size = 72, center = "", labels = false } = {}) {
  const pad = labels ? 70 : 6;
  const S = size + pad * 2, c = S / 2, R = size / 2 - size * 0.06, r = R * 0.6;
  const sw = size * 0.11, sw2 = size * 0.07;
  let out = `<svg class="loop" viewBox="0 0 ${S} ${S}" width="${labels ? "100%" : S}" ${labels ? "" : `height="${S}"`} role="img" aria-label="${esc(company.name)} loop">`;
  Object.keys(STAGES).forEach((k, i) => {
    const a0 = i * 72 + 4, a1 = (i + 1) * 72 - 4;
    const g = bestGrade(company, `stage.${k}`);
    out += `<path class="track" d="${arcPath(c, c, R, a0, a1)}" stroke-width="${sw}" />`;
    if (g) out += `<path class="arc" d="${arcPath(c, c, R, a0, a1)}" stroke="#ff825e" stroke-opacity="${GRADES[g].weight}" stroke-width="${sw}" />`;
    if (labels) {
      const [lx, ly] = polar(c, c, R + sw + 16, (a0 + a1) / 2);
      const anchor = lx < c - 8 ? "end" : lx > c + 8 ? "start" : "middle";
      out += `<text x="${lx}" y="${ly + 4}" text-anchor="${anchor}">${k[0].toUpperCase() + k.slice(1)}</text>`;
    }
  });
  Object.keys(GENERATION_TESTS).forEach((k, i) => {
    const a0 = i * 90 + 7, a1 = (i + 1) * 90 - 7;
    const g = bestGrade(company, `gen.${k}`);
    out += `<path class="track" d="${arcPath(c, c, r, a0, a1)}" stroke-width="${sw2}" />`;
    if (g) out += `<path class="gen" d="${arcPath(c, c, r, a0, a1)}" stroke="#ffac8c" stroke-opacity="${GRADES[g].weight}" stroke-width="${sw2}" />`;
  });
  const hw = bestGrade(company, "stage.hardware");
  if (hw) { const [hx, hy] = polar(c, c, R + sw * 0.95, 0); out += `<circle class="hw" cx="${hx}" cy="${hy}" r="${size * 0.045}" fill-opacity="${GRADES[hw].weight}" />`; }
  if (center !== "") out += `<text class="core" x="${c}" y="${c + 5}" text-anchor="middle">${esc(center)}</text>`;
  return out + "</svg>";
}

// ---------- Tooltip shared by every chart ----------
let tip;
export function tooltip() {
  if (!tip) {
    tip = document.createElement("div");
    tip.className = "viz-tip";
    tip.setAttribute("role", "status");
    tip.hidden = true;
    document.body.append(tip);
  }
  return {
    show(html, x, y) {
      tip.innerHTML = html; tip.hidden = false;
      const w = tip.offsetWidth, h = tip.offsetHeight;
      const left = Math.min(window.innerWidth - w - 12, x + 14), top = y - h - 12 < 8 ? y + 18 : y - h - 12;
      tip.style.transform = `translate(${Math.max(8, left)}px, ${top}px)`;
    },
    hide() { tip.hidden = true; },
  };
}

// Small single-series time chart with an optional projection band. One axis, always.
export function timeChart(points, { width = 520, height = 200, format = money, projection = null, label = "", color = "#ff825e", log = false } = {}) {
  const pts = points.filter((p) => p.value != null && p.date).map((p) => ({ ...p, t: new Date(p.date).getTime() })).sort((a, b) => a.t - b.t);
  if (!pts.length) return "";
  const proj = projection ? { t: new Date(projection.date).getTime(), ...projection } : null;
  const m = { l: 56, r: proj ? 70 : 20, t: 16, b: 28 };
  const ts = pts.map((p) => p.t).concat(proj ? [proj.t] : []);
  const vs = pts.map((p) => p.value).concat(proj ? [proj.lo, proj.hi] : []);
  const t0 = Math.min(...ts), t1 = Math.max(...ts) || t0 + 1;
  const vmax = Math.max(...vs) * 1.1, vmin = log ? Math.min(...vs) * 0.8 : 0;
  const x = (t) => m.l + ((t - t0) / Math.max(1, t1 - t0)) * (width - m.l - m.r);
  const y = log ? (v) => height - m.b - (Math.log(v / vmin) / Math.log(vmax / vmin)) * (height - m.t - m.b)
    : (v) => height - m.b - ((v - vmin) / (vmax - vmin || 1)) * (height - m.t - m.b);
  const ticks = [0, 0.5, 1].map((f) => (log ? vmin * Math.pow(vmax / vmin, f) : vmin + f * (vmax - vmin)));
  let s = `<svg class="tchart" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(label)}">`;
  ticks.forEach((v) => { s += `<line class="grid" x1="${m.l}" x2="${width - m.r}" y1="${y(v)}" y2="${y(v)}" /><text class="axis" x="${m.l - 8}" y="${y(v) + 4}" text-anchor="end">${format(v)}</text>`; });
  const years = [...new Set(pts.map((p) => new Date(p.t).getFullYear()).concat(proj ? [new Date(proj.t).getFullYear()] : []))];
  years.forEach((yr) => { const t = new Date(`${yr}-01-01`).getTime(); if (t >= t0 && t <= t1) s += `<text class="axis" x="${x(t)}" y="${height - 8}" text-anchor="middle">${yr}</text>`; });
  if (proj) {
    const last = pts[pts.length - 1];
    s += `<path class="band" d="M${x(last.t)} ${y(last.value)} L${x(proj.t)} ${y(proj.hi)} L${x(proj.t)} ${y(proj.lo)} Z" fill="${color}" />`;
    s += `<line class="proj" x1="${x(last.t)}" y1="${y(last.value)}" x2="${x(proj.t)}" y2="${y(proj.mid)}" stroke="${color}" />`;
    s += `<text class="axis" x="${x(proj.t) + 6}" y="${y(proj.mid) + 4}">${format(proj.mid)}</text>`;
  }
  s += `<polyline class="line" fill="none" stroke="${color}" points="${pts.map((p) => `${x(p.t)},${y(p.value)}`).join(" ")}" />`;
  pts.forEach((p) => { s += `<circle class="dot" cx="${x(p.t)}" cy="${y(p.value)}" r="4" fill="${color}" data-tip="${esc(`${fmtDate(p.date)}: ${format(p.value)}${p.grade ? ` (grade ${p.grade})` : ""}`)}" />`; });
  return s + "</svg>";
}

export function wireTips(root) {
  const t = tooltip();
  root.addEventListener("pointermove", (e) => {
    const el = e.target.closest("[data-tip]");
    if (!el) return t.hide();
    t.show(el.getAttribute("data-tip"), e.clientX, e.clientY);
  });
  root.addEventListener("pointerleave", () => t.hide());
  root.addEventListener("focusin", (e) => {
    const el = e.target.closest("[data-tip]");
    if (!el) return;
    const b = el.getBoundingClientRect();
    t.show(el.getAttribute("data-tip"), b.right, b.top);
  });
  root.addEventListener("focusout", () => t.hide());
}

export const NAV = (active) => `
  <header class="nav">
    <div class="wrap nav-inner">
      <a class="logo" href="${href("../index.html")}" aria-label="The RSI Book home"><span class="logo-mark" aria-hidden="true">/</span><span>The RSI Book</span></a>
      <nav class="nav-links" aria-label="RSI Leaderboard">
        <a href="${href("../leaderboard.html")}"${active === "results" ? ' aria-current="page"' : ""}>Results</a>
                <a href="${href("./forecast.html")}"${active === "forecast" ? ' aria-current="page"' : ""}>Forecast</a>
        <a href="${href("./method.html")}"${active === "method" ? ' aria-current="page"' : ""}>Method</a>
      </nav>
      <a class="nav-cta" href="https://github.com/bhavsarpratik/rsi/tree/master/leaderboard">Data</a>
    </div>
  </header>`;
