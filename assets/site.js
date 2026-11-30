/*
 * The RSI Book — Shared Page Runtime
 * Handles theme toggle, reading progress, TOC drawer/sidebar,
 * research library filters, syntax highlighting + copy buttons,
 * and unified Mermaid diagram theming.
 */
(function () {
  const root = document.documentElement;

  /* ---- Theme toggle ---- */
  function syncThemeMeta(theme) {
    let meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'theme-color';
      document.head.appendChild(meta);
    }
    meta.content = theme === 'dark' ? '#161412' : '#faf9f7';
  }

  function applyTheme(theme, persist) {
    if (theme === 'dark') root.setAttribute('data-theme', 'dark');
    else root.removeAttribute('data-theme');
    syncThemeMeta(theme);
    const btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.setAttribute('aria-pressed', String(theme === 'dark'));
      btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
      btn.title = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
    }
    if (persist) {
      try { localStorage.setItem('rsi_theme', theme); } catch (_) {}
    }
    if (typeof window.renderMermaid === 'function') window.renderMermaid();
  }

  const initialTheme = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  syncThemeMeta(initialTheme);

  const themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    themeBtn.setAttribute('aria-pressed', String(initialTheme === 'dark'));
    themeBtn.setAttribute('aria-label', initialTheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    themeBtn.title = initialTheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
    themeBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next, true);
    });
  }

  /* ---- Reading progress bar ---- */
  const progressBar = document.getElementById('progress');
  if (progressBar) {
    let raf = false;
    const updateProgress = () => {
      raf = false;
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      progressBar.style.width = (max > 0 ? Math.min(100, Math.max(0, (h.scrollTop / max) * 100)) : 0) + '%';
    };
    window.addEventListener('scroll', () => {
      if (!raf) {
        raf = true;
        window.requestAnimationFrame(updateProgress);
      }
    }, { passive: true });
    updateProgress();
  }

  /* ---- Sidebar collapse & mobile drawer ---- */
  const shell = document.querySelector('.shell');
  const toc = document.getElementById('toc');
  const tocToggle = document.getElementById('toc-toggle');
  const sidebarBtn = document.getElementById('sidebar-toggle');

  if (shell && toc) {
    let scrim = document.querySelector('.toc-scrim');
    if (!scrim) {
      scrim = document.createElement('div');
      scrim.className = 'toc-scrim';
      document.body.appendChild(scrim);
    }

    const setDrawer = (open) => {
      toc.classList.toggle('open', open);
      scrim.classList.toggle('show', open);
      document.body.classList.toggle('drawer-open', open);
      if (tocToggle) {
        tocToggle.setAttribute('aria-expanded', String(open));
        tocToggle.textContent = open ? 'Close' : 'Contents';
      }
    };

    if (tocToggle) {
      tocToggle.addEventListener('click', () => setDrawer(!toc.classList.contains('open')));
    }
    scrim.addEventListener('click', () => setDrawer(false));
    toc.addEventListener('click', (e) => {
      if (e.target.closest('a')) setDrawer(false);
    });

    try {
      if (localStorage.getItem('rsi_sidebar') === 'hidden') shell.classList.add('toc-hidden');
    } catch (_) {}

    if (sidebarBtn) {
      sidebarBtn.setAttribute('aria-expanded', String(!shell.classList.contains('toc-hidden')));
      sidebarBtn.addEventListener('click', () => {
        const hidden = shell.classList.toggle('toc-hidden');
        sidebarBtn.setAttribute('aria-expanded', String(!hidden));
        try { localStorage.setItem('rsi_sidebar', hidden ? 'hidden' : 'open'); } catch (_) {}
      });
    }
  }

  /* ---- Homepage Research Library category filter ---- */
  const filterButtons = Array.from(document.querySelectorAll('.filter-pill[data-filter]'));
  const libraryGroups = Array.from(document.querySelectorAll('.library-group[data-group]'));
  if (filterButtons.length && libraryGroups.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const active = btn.dataset.filter;
        filterButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        libraryGroups.forEach((group) => {
          group.hidden = active !== 'all' && group.dataset.group !== active;
        });
      });
    });
  }

  /* ---- Code highlighting & copy buttons (.codeblock and .loop) ---- */
  const codeblocks = document.querySelectorAll('.codeblock');
  const loops = document.querySelectorAll('.loop');
  if (codeblocks.length || loops.length) {
    const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const PY_KW = new Set('while if else elif for in def return import from class with as try except finally raise yield lambda and or not is pass break continue global nonlocal assert del await async match case'.split(' '));
    const PY_CONST = new Set(['None', 'True', 'False']);
    const PY_BI = new Set('print len range int str float dict list set tuple bool json open enumerate isinstance zip map filter sorted sum min max abs round type super getattr setattr hasattr'.split(' '));
    const SH_CMD = new Set('pip python python3 export cd ls echo cat git curl wget mkdir rm cp mv chmod source pytest node npm pip3 uv'.split(' '));
    const wrap = (cls, text) => '<span class="tok-' + cls + '">' + esc(text) + '</span>';

    function highlight(code, lang) {
      if (lang === 'text') return esc(code);
      let out = '', last = 0, m;
      if (lang === 'json') {
        const re = /("(?:\\.|[^"\\])*")(\s*:)?|(-?\b\d+\.?\d*\b)|\b(true|false|null)\b/g;
        while ((m = re.exec(code))) {
          out += esc(code.slice(last, m.index));
          if (m[1] !== undefined) out += wrap(m[2] ? 'key' : 'str', m[1]) + (m[2] ? esc(m[2]) : '');
          else if (m[3] !== undefined) out += wrap('num', m[3]);
          else if (m[4] !== undefined) out += wrap('kw', m[4]);
          last = re.lastIndex;
        }
        return out + esc(code.slice(last));
      }
      const re = /(#[^\n]*)|("""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(\b\d+\.?\d*\b)|(\$\w+)|([A-Za-z_]\w*)/g;
      while ((m = re.exec(code))) {
        out += esc(code.slice(last, m.index));
        if (m[1] !== undefined) out += wrap('com', m[1]);
        else if (m[2] !== undefined) out += wrap('str', m[2]);
        else if (m[3] !== undefined) out += wrap('num', m[3]);
        else if (m[4] !== undefined) out += wrap('bi', m[4]);
        else if (m[5] !== undefined) {
          const id = m[5], after = code.slice(re.lastIndex);
          if (lang === 'python') {
            if (PY_KW.has(id)) out += wrap('kw', id);
            else if (PY_CONST.has(id)) out += wrap('num', id);
            else if (PY_BI.has(id)) out += wrap('bi', id);
            else if (/^\s*\(/.test(after)) out += wrap('fn', id);
            else out += esc(id);
          } else {
            out += SH_CMD.has(id) ? wrap('key', id) : esc(id);
          }
        }
        last = re.lastIndex;
      }
      return out + esc(code.slice(last));
    }

    function langFor(name) {
      if (/\.py$/.test(name)) return 'python';
      if (/\.json$/.test(name)) return 'json';
      if (name === 'terminal') return 'bash';
      return 'text';
    }

    const COPY_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>';

    function makeCopyBtn(getText) {
      const b = document.createElement('button');
      b.className = 'copybtn';
      b.type = 'button';
      b.innerHTML = COPY_SVG + '<span>Copy</span>';
      b.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(getText());
        } catch (_) {
          const ta = document.createElement('textarea');
          ta.value = getText();
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand('copy'); } catch (__) {}
          document.body.removeChild(ta);
        }
        b.classList.add('copied');
        b.querySelector('span').textContent = 'Copied';
        setTimeout(() => {
          b.classList.remove('copied');
          b.querySelector('span').textContent = 'Copy';
        }, 1600);
      });
      return b;
    }

    codeblocks.forEach((block) => {
      const pre = block.querySelector('pre');
      const fnEl = block.querySelector('.filename');
      if (!pre || block.querySelector('.copybtn')) return;
      const raw = pre.textContent;
      const lang = langFor(fnEl ? fnEl.textContent.trim() : '');
      if (lang !== 'text') pre.innerHTML = highlight(raw, lang);
      const btn = makeCopyBtn(() => raw);
      if (fnEl) {
        fnEl.appendChild(btn);
      } else {
        btn.style.position = 'absolute';
        btn.style.top = '12px';
        btn.style.right = '12px';
        block.appendChild(btn);
      }
    });

    loops.forEach((block) => {
      const pre = block.querySelector('pre');
      if (!pre || block.querySelector('.copybtn')) return;
      const raw = pre.textContent.replace(/^\n/, '');
      block.appendChild(makeCopyBtn(() => raw));
    });
  }

  /* ---- Unified Mermaid diagrams (for all research notes) ---- */
  const mermaidNodes = document.querySelectorAll('.mermaid');

  // ELK routes connectors at right angles but rounds each bend, and clips a connector at a
  // diamond's slanted side, which leaves a short diagonal stub. Square the bends, and run a
  // connector that touches a diamond straight along its last segment to the diamond's edge.
  function squareEdges(svg) {
    const near = (a, b) => Math.abs(a - b) < 0.5;
    const diamonds = [...svg.querySelectorAll('.node polygon')];

    svg.querySelectorAll('path.flowchart-link').forEach((path) => {
      const d = path.getAttribute('d') || '';
      const nums = (s) => (s.match(/-?\d*\.?\d+(?:e-?\d+)?/gi) || []).map(Number);
      const pts = [];
      for (const [, cmd, args] of d.matchAll(/([MLQ])([^MLQ]*)/g)) {
        const n = nums(args);
        if (cmd === 'Q' && n.length === 4) pts.push({ x: n[0], y: n[1] }, { x: n[2], y: n[3] });
        else if ((cmd === 'M' || cmd === 'L') && n.length === 2) pts.push({ x: n[0], y: n[1] });
        else return; // A path this pass does not understand is left as drawn.
      }
      if (pts.length < 3) return;

      const toPath = path.getCTM() && path.getCTM().inverse();
      const isDiagonal = (a, b) => !near(a.x, b.x) && !near(a.y, b.y);
      // list[0] is the connector's end. Drop the diagonal points ELK traced along the
      // diamond's side and land the first straight segment on the diamond instead.
      const snap = (list) => {
        let j = 0;
        while (j + 2 < list.length && isDiagonal(list[j], list[j + 1])) j++;
        if (j === 0 || isDiagonal(list[j], list[j + 1]) || !toPath) return list;
        const end = list[0];
        const nb = list[j];
        const vertical = near(nb.x, list[j + 1].x);
        for (const poly of diamonds) {
          const m = toPath.multiply(poly.getCTM());
          const corners = [...poly.points].map((p) => new DOMPoint(p.x, p.y).matrixTransform(m));
          let best = null;
          let gap = Infinity;
          corners.forEach((a, i) => {
            const b = corners[(i + 1) % corners.length];
            // Distance from the clipped end to this side, to keep the arrowhead's offset.
            const len = Math.hypot(b.x - a.x, b.y - a.y) || 1;
            const t = Math.max(0, Math.min(1, ((end.x - a.x) * (b.x - a.x) + (end.y - a.y) * (b.y - a.y)) / (len * len)));
            gap = Math.min(gap, Math.hypot(end.x - (a.x + t * (b.x - a.x)), end.y - (a.y + t * (b.y - a.y))));
            // Where the straight segment, extended, crosses this side.
            const [lo, hi, c] = vertical ? [a.x, b.x, nb.x] : [a.y, b.y, nb.y];
            if (near(lo, hi) || c < Math.min(lo, hi) || c > Math.max(lo, hi)) return;
            const f = (c - lo) / (hi - lo);
            const hit = vertical ? { x: c, y: a.y + f * (b.y - a.y) } : { x: a.x + f * (b.x - a.x), y: c };
            if (!best || Math.hypot(hit.x - end.x, hit.y - end.y) < Math.hypot(best.x - end.x, best.y - end.y)) best = hit;
          });
          if (!best || gap > 12) continue;
          const len = Math.hypot(nb.x - best.x, nb.y - best.y) || 1;
          const snapped = { x: best.x + ((nb.x - best.x) / len) * gap, y: best.y + ((nb.y - best.y) / len) * gap };
          return [snapped, ...list.slice(j)];
        }
        return list;
      };
      const squared = snap(snap(pts).reverse()).reverse();
      path.setAttribute('d', 'M' + squared.map((p) => `${p.x},${p.y}`).join('L'));
    });
  }

  if (mermaidNodes.length) {
    const lightVars = {
      primaryColor: '#ffffff',
      primaryTextColor: '#1b1815',
      primaryBorderColor: '#cbc2b8',
      lineColor: '#6f665e',
      secondaryColor: '#fdf0ea',
      secondaryTextColor: '#1b1815',
      secondaryBorderColor: '#cbc2b8',
      tertiaryColor: '#f4f2ee',
      tertiaryTextColor: '#1b1815',
      tertiaryBorderColor: '#cbc2b8',
      clusterBkg: '#f4f2ee',
      clusterBorder: '#cbc2b8',
      edgeLabelBackground: '#faf9f7',
      fontSize: '14px',
    };
    const darkVars = {
      primaryColor: '#231f1c',
      primaryTextColor: '#f2ebe2',
      primaryBorderColor: '#4a423b',
      lineColor: '#9d9186',
      secondaryColor: '#3a2219',
      secondaryTextColor: '#f2ebe2',
      secondaryBorderColor: '#4a423b',
      tertiaryColor: '#1c1916',
      tertiaryTextColor: '#f2ebe2',
      tertiaryBorderColor: '#4a423b',
      clusterBkg: '#1c1916',
      clusterBorder: '#4a423b',
      edgeLabelBackground: '#1c1916',
      fontSize: '14px',
    };

    // ELK routes every connector as straight segments with right-angle turns.
    // If it fails to load, Mermaid's default layout draws stepped connectors instead.
    Promise.all([
      import('https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs'),
      import('https://cdn.jsdelivr.net/npm/@mermaid-js/layout-elk@0.2.3/dist/mermaid-layout-elk.esm.min.mjs').catch(() => null),
    ])
      .then(([{ default: mermaid }, elk]) => {
        if (elk) mermaid.registerLayoutLoaders(elk.default);
        window.mermaid = mermaid;

        // Labels are 14px. A left-to-right flowchart that would have to shrink below 80% to fit
        // its column (labels under ~11px) is drawn top-to-bottom instead, if that is clearly
        // narrower. No diagram shrinks below 70% (labels ~10px); a wider one scrolls sideways.
        const READABLE = 0.8;
        const FLOOR = 0.7;
        const LEFT_TO_RIGHT = /^(\s*(?:flowchart|graph)\s+)(?:LR|RL)\b/;
        let probes = 0;
        const decode = (html) => {
          const t = document.createElement('textarea');
          t.innerHTML = html;
          return t.value;
        };
        const room = (el) => {
          const cs = getComputedStyle(el);
          return el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
        };
        const stackedSource = (src) => src.replace(LEFT_TO_RIGHT, '$1TD');
        const naturalWidth = async (src) => {
          const { svg } = await mermaid.render(`mermaid-probe-${++probes}`, decode(src));
          return Number((/viewBox="[-\d.]+ [-\d.]+ ([\d.]+)/.exec(svg) || [])[1]) || 0;
        };
        // Lay a left-to-right diagram out once each way, off the page, to learn both widths.
        const measure = async (el) => {
          if (el.dataset.lrWidth || !LEFT_TO_RIGHT.test(el.dataset.src)) return;
          try {
            el.dataset.lrWidth = await naturalWidth(el.dataset.src);
            el.dataset.tdWidth = await naturalWidth(stackedSource(el.dataset.src));
          } catch (_) {
            el.dataset.lrWidth = '0';
            el.dataset.tdWidth = '0';
          }
        };
        const shouldStack = (el) => {
          const lr = Number(el.dataset.lrWidth);
          const td = Number(el.dataset.tdWidth);
          return lr * READABLE > room(el) && td > 0 && td < lr * 0.85;
        };
        const applyFloor = (el) => {
          const svg = el.querySelector('svg');
          if (!svg || !svg.viewBox.baseVal) return;
          const floor = svg.viewBox.baseVal.width * FLOOR;
          svg.style.minWidth = floor > room(el) ? `${Math.round(floor)}px` : '';
        };

        const renderAll = async () => {
          const dark = root.getAttribute('data-theme') === 'dark';
          const els = [...document.querySelectorAll('.mermaid')];
          mermaid.initialize({
            startOnLoad: false,
            theme: 'base',
            fontFamily: '"Instrument Sans", system-ui, sans-serif',
            layout: elk ? 'elk' : 'dagre',
            // Break cycles in reading order: from each diagram's entry points, or its first node.
            elk: { keepEntryNodeOnTop: true, cycleBreakingStrategy: 'DEPTH_FIRST' },
            flowchart: { curve: elk ? 'linear' : 'step', padding: 14 },
            themeVariables: dark ? darkVars : lightVars,
          });
          for (const el of els) {
            // innerHTML keeps the <br/> line breaks that textContent would drop.
            if (!el.dataset.src) el.dataset.src = el.innerHTML;
            await measure(el);
            const stacked = el.dataset.lrWidth !== undefined && shouldStack(el);
            el.dataset.stacked = String(stacked);
            el.removeAttribute('data-processed');
            el.innerHTML = stacked ? stackedSource(el.dataset.src) : el.dataset.src;
          }
          await mermaid.run({ nodes: els });
          els.forEach((el) => {
            const svg = el.querySelector('svg');
            if (svg && elk) squareEdges(svg);
            applyFloor(el);
          });
        };

        // Theme changes and resizes can ask for a redraw mid-render; queue them.
        let rendering = Promise.resolve();
        window.renderMermaid = () => (rendering = rendering.then(renderAll, renderAll));
        window.renderMermaid();

        // On resize, update the scroll floors, and redraw if a diagram should change direction.
        let resizeTimer;
        window.addEventListener('resize', () => {
          clearTimeout(resizeTimer);
          resizeTimer = setTimeout(() => {
            document.querySelectorAll('.mermaid').forEach(applyFloor);
            const changed = [...document.querySelectorAll('.mermaid[data-lr-width]')]
              .some((el) => shouldStack(el) !== (el.dataset.stacked === 'true'));
            if (changed) window.renderMermaid();
          }, 200);
        });
      })
      .catch(() => {
        /* Offline fallback: leave raw Mermaid definition intact */
      });
  }
})();
