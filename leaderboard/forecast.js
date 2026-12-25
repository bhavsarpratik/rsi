import { fitExponential } from "./score.js";
import { $, esc, fmtDate, loadData, wireTips, NAV } from "./lib.js";

function renderForecast(fc, asOf) {
  const host = $("[data-forecast]");
  if (!fc?.indicators?.length) { host.innerHTML = "<p>No forecast data yet.</p>"; return; }
  const horizon = new Date("2028-12-31").getTime();
  host.innerHTML = fc.indicators.filter((ind) => (ind.points || []).filter((p) => p.value != null).length >= 2).map((ind) => {
    const pts = ind.points.filter((p) => p.value != null).map((p) => ({ ...p, t: new Date(p.date).getTime() })).sort((a, b) => a.t - b.t);
    const fit = pts.length >= 4 && ind.trend !== false ? fitExponential(pts) : null;
    const isShare = /%|share|percent/i.test(ind.unit || "");
    const cap = isShare ? 100 : Infinity;
    const W = 420, H = 220, m = { l: 56, r: 16, t: 14, b: 26 };
    const t0 = pts[0].t, t1 = horizon;
    const fitEnd = fit ? Math.min(cap, fit.at(t1)) : pts[pts.length - 1].value;
    const milestones = (ind.milestones || []).filter((ms) => ms.value != null);
    const logScale = ind.scale === "log";
    const vmaxRaw = Math.max(...pts.map((p) => p.value), Number.isFinite(fitEnd) ? fitEnd : 0, ...milestones.map((x) => x.value));
    const vmax = isShare ? Math.min(100, vmaxRaw * 1.1) : vmaxRaw * 1.15;
    const vmin = logScale ? Math.min(...pts.map((p) => p.value)) / 2 : 0;
    const X = (t) => m.l + ((t - t0) / (t1 - t0)) * (W - m.l - m.r);
    const Y = logScale ? (v) => H - m.b - (Math.log(Math.min(Math.max(v, vmin), vmax) / vmin) / Math.log(vmax / vmin)) * (H - m.t - m.b)
      : (v) => H - m.b - (Math.min(v, vmax) / vmax) * (H - m.t - m.b);
    const fmt = (v) => (isShare ? `${v.toFixed(v < 10 ? 1 : 0)}%` : v >= 1e6 ? v.toExponential(0).replace("+", "") : v >= 100 ? Math.round(v).toLocaleString("en") : String(+v.toFixed(1)));
    let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(ind.name)}">`;
    const ticks = logScale ? [vmin, Math.sqrt(vmin * vmax), vmax] : [0, vmax / 2, vmax];
    ticks.forEach((v) => (s += `<line class="grid" x1="${m.l}" x2="${W - m.r}" y1="${Y(v)}" y2="${Y(v)}" /><text class="axis" x="${m.l - 6}" y="${Y(v) + 4}" text-anchor="end">${fmt(v)}</text>`));
    const y0 = new Date(t0).getFullYear();
    for (let yr = y0 + 1; yr <= 2028; yr++) { const t = new Date(`${yr}-01-01`).getTime(); s += `<text class="axis" x="${X(t)}" y="${H - 8}" text-anchor="middle">${yr}</text>`; }
    const nowX = X(new Date(fc.as_of || asOf).getTime());
    s += `<line class="now" x1="${nowX}" x2="${nowX}" y1="${m.t}" y2="${H - m.b}" /><text class="axis" x="${nowX + 4}" y="${m.t + 10}">now</text>`;
    let cross = "";
    milestones.forEach((ms) => {
      if (ms.value > vmax) return;
      s += `<line class="milestone" x1="${m.l}" x2="${W - m.r}" y1="${Y(ms.value)}" y2="${Y(ms.value)}" /><text class="axis ms" x="${W - m.r - 4}" y="${Y(ms.value) - 5}" text-anchor="end">${esc(ms.label)}</text>`;
      const last = pts[pts.length - 1];
      if (fit && !cross && fit.doublingMonths && last.value < ms.value) {
        const tc = last.t + (Math.log(ms.value / fit.at(last.t)) / Math.log(2)) * fit.doublingMonths * 30.44 * 864e5;
        if (tc > last.t && tc < horizon + 3 * 365 * 864e5) cross = `${ms.label}: around ${new Date(tc).toLocaleString("en", { month: "short", year: "numeric" })} if the trend holds.`;
      }
    });
    if (fit) {
      const steps = 40, tStart = pts[0].t;
      const path = Array.from({ length: steps + 1 }, (_, i) => { const t = tStart + ((t1 - tStart) * i) / steps; return `${X(t)},${Y(Math.min(cap, fit.at(t)))}`; });
      s += `<polyline class="fitline" fill="none" points="${path.join(" ")}" />`;
    }
    s += `<polyline class="line" fill="none" stroke="#ff825e" points="${pts.map((p) => `${X(p.t)},${Y(p.value)}`).join(" ")}" />`;
    pts.forEach((p) => (s += `<circle class="dot" cx="${X(p.t)}" cy="${Y(p.value)}" r="4" fill="#ff825e" tabindex="0" data-tip="${esc(`${fmtDate(p.date)}: ${fmt(p.value)} ${ind.unit || ""}${p.note ? `. ${p.note}` : ""} (grade ${p.grade || "?"})`)}" />`));
    s += "</svg>";
    const dbl = fit?.doublingMonths && fit.doublingMonths < 120 ? `Doubling every ${fit.doublingMonths.toFixed(1)} months on the fitted trend.` : "";
    return `<figure class="fc-card"><figcaption><h3>${esc(ind.name)}</h3><p class="fc-meta">${esc(ind.org || "")}${ind.unit ? ` · ${esc(ind.unit)}` : ""} · ${pts.length} points</p></figcaption>${s}
      <p class="fc-read">${esc([dbl, cross].filter(Boolean).join(" ") || (ind.trend === false ? "Points come from different organizations, so no single trend line is drawn." : `Only ${pts.length} points, too few for a trend line. Read it beside the external forecasts below.`))}${isShare ? " Shares cannot pass 100%, so the real curve bends sooner." : ""}</p>
      ${ind.caveat ? `<p class="fc-caveat">${esc(ind.caveat)}</p>` : ""}</figure>`;
  }).join("");
  const ext = fc.external_forecasts || [];
  $("[data-ext-forecasts]").innerHTML = ext.length ? `<h3>What others forecast</h3><ul>${ext.map((e) => `<li><strong>${esc(e.name)}</strong>: ${esc(e.claim)} <a class="src" href="${esc(e.url)}" target="_blank" rel="noopener">${fmtDate(e.date) || "Source"}</a></li>`).join("")}</ul>` : "";
}


async function main() {
  $("[data-nav]").outerHTML = NAV("forecast");
  const { db, forecast } = await loadData();
  renderForecast(forecast, db.as_of);
  wireTips(document.body);
}
main();
