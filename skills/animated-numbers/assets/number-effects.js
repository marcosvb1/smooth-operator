/*! number-effects: 24 ways to animate a number, no dependencies. MIT, github.com/marcosvb1/smooth-operator
 *
 * Every effect is a pure function of progress: `create(el, from, to, opts)` returns `draw(p)`, p from 0 to 1.
 * The same effect therefore runs in a page (play), on scroll (playOnView) and in a video, where the
 * renderer asks for frame N and gets the same picture every time (create + draw(frame / total)).
 *
 *   NumberFX.play(el, 'ticker', 1284, 1291)
 *   NumberFX.playOnView(el, 'count', 0, 48250, { duration: 1400 })
 *   const draw = NumberFX.create(el, 'odometer', 0, 48250); draw(frame / 45)
 *
 * Copy the whole file, or only the effect you use plus the helpers it calls.
 */
(function (root) {
  'use strict';

  // ---------- helpers ----------
  const clamp = (x) => Math.min(1, Math.max(0, x));
  const lerp = (a, b, p) => a + (b - a) * p;
  const mod = (n, m) => ((n % m) + m) % m;
  const easeOut = (p) => 1 - Math.pow(1 - p, 4);
  const easeInOut = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
  const spring = (p) => (p >= 1 ? 1 : 1 - Math.exp(-6 * p) * Math.cos(9 * p));
  const isDigit = (c) => c >= '0' && c <= '9';

  // Repeatable "random": a video renders frames out of order, so Math.random() would flicker.
  const noise = (a, b) => {
    const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
    return x - Math.floor(x);
  };

  const decimalsOf = (n) => {
    const s = String(n);
    return /e/i.test(s) ? 0 : (s.split('.')[1] || '').length;
  };

  function defaults(from, to, opts) {
    const o = Object.assign({ locale: undefined }, opts);
    o.decimals = o.decimals ?? Math.min(6, Math.max(decimalsOf(from), decimalsOf(to)));
    if (!o.format) {
      const nf = new Intl.NumberFormat(o.locale, Object.assign(
        { minimumFractionDigits: o.decimals, maximumFractionDigits: o.decimals }, o.intl));
      o.format = (n) => nf.format(n);
    }
    return o;
  }

  function h(css, text) {
    const s = document.createElement('span');
    s.style.cssText = css;
    if (text != null) s.textContent = text;
    return s;
  }
  const CELL = 'display:inline-block;position:relative;white-space:pre;';
  const LAYER = 'display:inline-block;white-space:pre;';
  const OVER = 'position:absolute;inset:0;white-space:pre;text-align:center;';

  // Lines two strings up from the right, so 999 -> 1,000 keeps units under units.
  // A shared prefix ("$", "R$ ") stays at the left instead of sliding under a digit.
  function align(a, b) {
    const A = [...a], B = [...b], head = [];
    while (A.length && A[0] === B[0] && !isDigit(A[0])) { head.push(A.shift()); B.shift(); }
    const n = Math.max(A.length, B.length);
    const pairs = head.map((c) => [c, c]);
    for (let i = 0; i < n; i++) pairs.push([A[A.length - n + i] ?? '', B[B.length - n + i] ?? '']);
    return pairs.map(([x, y], index) => ({ a: x, b: y, index }));
  }

  // One cell per character. A cell that only exists on one side grows or shrinks its width.
  function cells(el, from, to, o) {
    const list = align(o.format(from), o.format(to));
    el.replaceChildren();
    for (const c of list) {
      c.el = h(CELL, c.b || c.a);
      el.append(c.el);
    }
    for (const c of list) {
      c.el.textContent = c.a;
      c.wa = c.a ? c.el.getBoundingClientRect().width : 0;
      c.el.textContent = c.b;
      c.wb = c.b ? c.el.getBoundingClientRect().width : 0;
      // Rects are scaled by CSS transforms on ancestors; undo that so widths are in local px.
      const scale = c.el.offsetWidth ? c.el.getBoundingClientRect().width / c.el.offsetWidth : 1;
      if (Math.abs(scale - 1) > 0.05) { c.wa /= scale; c.wb /= scale; }
    }
    return list;
  }
  const setWidth = (c, p) => {
    if (c.wa !== c.wb) c.el.style.width = lerp(c.wa, c.wb, p) + 'px';
  };

  // Two stacked copies of the whole number, old and new.
  function layers(el, from, to, o, clip) {
    el.replaceChildren();
    const box = h(CELL + (clip ? 'overflow:hidden;vertical-align:bottom;' : ''));
    const b = h(LAYER, o.format(to));
    const a = h(OVER + 'text-align:left;', o.format(from));
    el.append(box);
    box.append(a);
    a.style.position = 'static';
    const wa = box.offsetWidth;
    a.style.position = 'absolute';
    box.append(b);
    const wb = box.offsetWidth;
    // The box goes from the old width to the new one, so neighbours slide instead of jumping.
    return { a, b, size: (p) => { if (wa !== wb) box.style.width = lerp(wa, wb, clamp(p)) + 'px'; } };
  }

  // A window onto an endless 0-9 strip; pos 12.5 is halfway from 2 to 3.
  function strip(cell) {
    cell.replaceChildren();
    cell.style.overflow = 'hidden';
    cell.style.verticalAlign = 'bottom';
    const sizer = h('visibility:hidden;', '0');
    const cur = h(OVER), next = h(OVER);
    cell.append(sizer, cur, next);
    return (pos) => {
      const n = Math.floor(pos + 1e-9), f = Math.max(0, pos - n);
      cur.textContent = mod(n, 10);
      next.textContent = mod(n + 1, 10);
      cur.style.transform = `translateY(${-f * 100}%)`;
      next.style.transform = `translateY(${(1 - f) * 100}%)`;
    };
  }

  // Shared by roll and slot: each digit travels to its target with `turns` extra spins.
  function rolling(el, from, to, o, turns, stagger) {
    const dir = to >= from ? 1 : -1;
    const list = cells(el, from, to, o);
    const span = 1 + stagger * (list.length - 1);
    for (const c of list) {
      if (isDigit(c.b) && (isDigit(c.a) || !c.a)) {
        const start = +c.a || 0;
        const extra = turns ? turns + c.index : 0;
        c.start = start;
        c.travel = dir * (mod(dir * (+c.b - start), 10) + 10 * extra);
        c.set = strip(c.el);
      }
    }
    return (p) => {
      for (const c of list) {
        const local = o.ease(clamp(p * span - stagger * c.index));
        setWidth(c, local);
        if (c.set) c.set(c.start + c.travel * local);
        else swapChar(c, local);
      }
    };
  }
  function swapChar(c, p) {
    if (c.a === c.b) return;
    c.el.textContent = p < 0.5 ? c.a : c.b;
    c.el.style.opacity = c.a && c.b ? Math.abs(p * 2 - 1) : c.b ? p : 1 - p;
  }

  // ---------- effects: name -> { ms, ease, make(el, from, to, o) -> draw(p) } ----------
  const effects = {
    // COUNT: the value passes through the numbers in between
    count: { group: 'count', ms: 1200, ease: easeOut, make: (el, from, to, o) => (p) => {
      el.textContent = o.format(lerp(from, to, o.ease(p)));
    } },
    steps: { group: 'count', ms: 900, ease: easeOut, make: (el, from, to, o) => {
      const n = o.steps || 8;
      return (p) => { el.textContent = o.format(lerp(from, to, Math.floor(o.ease(p) * n + 1e-9) / n)); };
    } },
    overshoot: { group: 'count', ms: 1200, ease: spring, make: (el, from, to, o) => (p) => {
      el.textContent = o.format(lerp(from, to, o.ease(p)));
    } },

    // ROLL: digits travel on a wheel
    roll: { group: 'roll', ms: 700, ease: easeOut, make: (el, a, b, o) => rolling(el, a, b, o, 0, 0) },
    slot: { group: 'roll', ms: 1800, ease: easeOut, make: (el, a, b, o) => rolling(el, a, b, o, o.turns || 2, 0.12) },
    odometer: { group: 'roll', ms: 1600, ease: easeInOut, make: (el, from, to, o) => {
      // Mechanical carry: a wheel moves only while the one to its right goes from 9 to 0.
      // Needs digits that are the value itself; "1.2K" or a negative number falls back to count.
      const digits = (n) => +o.format(n).replace(/\D/g, '');
      const fits = (n, s) => digits(n) === Math.round(n * s);
      const scale = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => Math.pow(10, k)).find((s) => fits(from, s) && fits(to, s));
      if (from < 0 || to < 0 || !scale) return effects.count.make(el, from, to, o);
      const always = o.format(0).replace(/\D/g, '').length; // "0.00" keeps three wheels open
      const least = Math.min(from, to) * scale;
      const wide = from > to ? from : to;
      const list = cells(el, wide, wide, o);
      let place = 0;
      for (const c of [...list].reverse()) if (isDigit(c.b)) { c.place = place++; c.set = strip(c.el); }
      let sig = 0;
      for (const c of [...list].reverse()) { c.sig = c.set ? c.place : sig; if (c.set) sig = c.place + 1; }
      const places = place;
      return (p) => {
        const v = lerp(from, to, o.ease(p)) * scale;
        let carry = v - Math.floor(v);
        let whole = Math.floor(v);
        for (const c of [...list].reverse()) {
          if (c.set) {
            const d = whole % 10;
            c.set(d + carry);
            carry = d === 9 ? carry : 0;
            whole = Math.floor(whole / 10);
          }
          // Leading wheels open up as the value reaches their place.
          if (c.sig >= always && c.sig < places) {
            const need = Math.pow(10, c.sig), room = Math.min(need * 0.1, need - least);
            const open = room > 0 ? clamp((v - need) / room + 1) : 1;
            c.el.style.width = c.wb * open + 'px';
            c.el.style.opacity = open;
          }
        }
      };
    } },
    ticker: { group: 'roll', ms: 450, ease: easeOut, make: (el, from, to, o) => {
      // Only the characters that changed move: up when the value rises, down when it falls.
      const dir = to >= from ? 1 : -1;
      const list = cells(el, from, to, o).filter((c) => c.a !== c.b);
      for (const c of list) {
        c.el.replaceChildren(h('visibility:hidden;', c.b || c.a), (c.x = h(OVER, c.a)), (c.y = h(OVER, c.b)));
        c.el.style.overflow = 'hidden';
        c.el.style.verticalAlign = 'bottom';
      }
      return (p) => {
        const e = o.ease(p);
        for (const c of list) {
          setWidth(c, e);
          c.x.style.transform = `translateY(${-dir * e * 100}%)`;
          c.y.style.transform = `translateY(${dir * (1 - e) * 100}%)`;
        }
      };
    } },

    // SWAP: old number out, new number in, nothing in between
    fade: { group: 'swap', ms: 300, ease: easeInOut, make: (el, a, b, o) => {
      const l = layers(el, a, b, o);
      return (p) => { const e = o.ease(p); l.size(e); l.a.style.opacity = clamp(1 - e * 2); l.b.style.opacity = clamp(e * 2 - 1); };
    } },
    slide: { group: 'swap', ms: 400, ease: easeOut, make: (el, a, b, o) => {
      const l = layers(el, a, b, o, true), d = b >= a ? 1 : -1;
      return (p) => {
        const e = o.ease(p);
        l.size(e);
        l.a.style.transform = `translateY(${-d * e * 100}%)`;
        l.b.style.transform = `translateY(${d * (1 - e) * 100}%)`;
      };
    } },
    blur: { group: 'swap', ms: 500, ease: easeInOut, make: (el, a, b, o) => {
      const l = layers(el, a, b, o);
      return (p) => {
        const e = o.ease(p);
        l.size(e);
        l.a.style.opacity = 1 - e; l.a.style.filter = `blur(${e * 0.25}em)`;
        l.b.style.opacity = e; l.b.style.filter = `blur(${(1 - e) * 0.25}em)`;
      };
    } },
    pop: { group: 'swap', ms: 450, ease: spring, make: (el, a, b, o) => {
      const l = layers(el, a, b, o);
      return (p) => {
        l.size(p * 5);
        l.a.style.opacity = clamp(1 - p * 5);
        l.b.style.opacity = clamp(p * 5);
        l.b.style.transform = `scale(${lerp(0.6, 1, o.ease(p))})`;
      };
    } },
    wipe: { group: 'swap', ms: 600, ease: easeInOut, make: (el, a, b, o) => {
      const l = layers(el, a, b, o);
      return (p) => {
        const e = o.ease(p) * 100;
        l.size(e / 100);
        l.a.style.clipPath = `inset(-10% 0 -10% ${e}%)`;
        l.b.style.clipPath = `inset(-10% ${100 - e}% -10% 0)`;
      };
    } },
    cube: { group: 'swap', ms: 700, ease: easeInOut, make: (el, a, b, o) => {
      const l = layers(el, a, b, o), d = b >= a ? 1 : -1;
      for (const s of [l.a, l.b]) { s.style.backfaceVisibility = 'hidden'; s.style.transformOrigin = '50% 50% -0.6em'; }
      return (p) => {
        const e = o.ease(p) * 90;
        l.size(e / 90);
        l.a.style.transform = `perspective(6em) rotateX(${d * e}deg)`;
        l.b.style.transform = `perspective(6em) rotateX(${d * (e - 90)}deg)`;
        l.a.style.opacity = e > 85 ? 0 : 1; l.b.style.opacity = e < 5 ? 0 : 1;
      };
    } },
    flap: { group: 'swap', ms: 900, ease: (p) => p, make: (el, from, to, o) => {
      // Departure board: the top half of the old digit falls and shows the bottom half of the new one.
      const list = cells(el, from, to, o);
      const TOP = 'inset(0 0 50% 0)', BOTTOM = 'inset(50% 0 0 0)';
      for (const c of list) {
        c.el.replaceChildren(h('visibility:hidden;', c.b || c.a));
        c.top = h(OVER + `clip-path:${TOP};`, c.b);
        c.bottom = h(OVER + `clip-path:${BOTTOM};`, c.a);
        c.fall = h(OVER);
        c.el.append(c.top, c.bottom, c.fall);
      }
      const span = 1 + 0.15 * (list.length - 1);
      return (p) => {
        for (const c of list) {
          const q = clamp(p * span - 0.15 * c.index);
          setWidth(c, q);
          if (c.a === c.b) continue;
          const first = q < 0.5;
          c.fall.textContent = first ? c.a : c.b;
          c.fall.style.clipPath = first ? TOP : BOTTOM;
          c.fall.style.transform = `perspective(4em) rotateX(${first ? -q * 180 : (1 - q) * 180}deg)`;
        }
      };
    } },

    // TEXT: the number behaves like type
    scramble: { group: 'text', ms: 900, ease: easeOut, make: (el, from, to, o) => {
      const end = [...o.format(to)];
      return (p) => {
        const locked = o.ease(p) * end.length, tick = Math.floor(p * 24);
        el.textContent = end.map((c, i) => (i < locked || !isDigit(c) ? c : Math.floor(noise(i + 1, tick) * 10))).join('');
      };
    } },
    typewriter: { group: 'text', ms: 700, ease: (p) => p, make: (el, from, to, o) => {
      const end = [...o.format(to)];
      const shown = h('white-space:pre;'), rest = h('white-space:pre;visibility:hidden;');
      el.replaceChildren(shown, rest);
      return (p) => {
        const n = Math.floor(o.ease(p) * end.length + 1e-9);
        shown.textContent = end.slice(0, n).join('');
        rest.textContent = end.slice(n).join('');
      };
    } },
    cascade: { group: 'text', ms: 800, ease: easeOut, make: (el, from, to, o) => {
      const list = cells(el, to, to, o), span = 1 + 0.15 * (list.length - 1);
      return (p) => list.forEach((c) => {
        const e = o.ease(clamp(p * span - 0.15 * c.index));
        c.el.style.opacity = e;
        c.el.style.transform = `translateY(${(1 - e) * 0.6}em)`;
      });
    } },
    wave: { group: 'text', ms: 900, ease: (p) => p, make: (el, from, to, o) => {
      const list = cells(el, from, to, o);
      return (p) => list.forEach((c) => {
        const q = clamp(p * 2 - c.index / list.length);
        setWidth(c, q);
        c.el.textContent = q < 0.5 ? c.a : c.b;
        c.el.style.transform = `translateY(${-Math.sin(q * Math.PI) * 0.35}em)`;
      });
    } },

    // SIGNAL: the number lands at once and something around it says what changed
    flash: { group: 'signal', ms: 1000, ease: (p) => p, make: (el, from, to, o) => {
      const tone = to >= from ? o.up || '#16a34a' : o.down || '#dc2626';
      const s = h('border-radius:.2em;', o.format(to));
      el.replaceChildren(s);
      return (p) => { s.style.backgroundColor = `color-mix(in srgb, ${tone} ${(1 - o.ease(p)) * 35}%, transparent)`; };
    } },
    delta: { group: 'signal', ms: 1400, ease: easeOut, make: (el, from, to, o) => {
      const d = to - from, tone = d >= 0 ? o.up || '#16a34a' : o.down || '#dc2626';
      const box = h(CELL, o.format(to));
      const tag = h(`position:absolute;left:100%;top:0;font-size:.45em;margin-left:.3em;color:${tone};`,
        (d >= 0 ? '+' : '\u2212') + o.format(Math.abs(d)));
      box.append(tag);
      el.replaceChildren(box);
      return (p) => {
        tag.style.transform = `translateY(${lerp(0.8, -0.4, o.ease(p))}em)`;
        tag.style.opacity = p < 0.15 ? p / 0.15 : clamp((1 - p) / 0.35);
      };
    } },

    // GRAPHIC: the number and a shape move on the same clock (these keep their shape at the end)
    ring: { group: 'graphic', keep: true, ms: 1200, ease: easeOut, make: (el, from, to, o) => {
      const max = o.max || 100;
      el.innerHTML = '<span style="display:inline-grid;place-items:center;"><svg viewBox="0 0 100 100" aria-hidden="true" style="grid-area:1/1;width:3em;height:3em;transform:rotate(-90deg)">' +
        '<circle cx="50" cy="50" r="44" fill="none" stroke="currentColor" stroke-opacity=".15" stroke-width="8"/>' +
        '<circle cx="50" cy="50" r="44" fill="none" stroke="currentColor" stroke-width="8" pathLength="100"/></svg>' +
        '<span style="grid-area:1/1"></span></span>';
      const arc = el.querySelectorAll('circle')[1], text = el.firstChild.lastChild;
      return (p) => {
        const v = lerp(from, to, o.ease(p));
        arc.setAttribute('stroke-dasharray', `${clamp(v / max) * 100} 100`);
        text.textContent = o.format(v);
      };
    } },
    bar: { group: 'graphic', keep: true, ms: 1000, ease: easeOut, make: (el, from, to, o) => {
      const max = o.max || 100;
      const text = h('display:block;');
      const track = h('display:block;height:.18em;margin-top:.15em;border-radius:1em;background:color-mix(in srgb, currentColor 15%, transparent);overflow:hidden;');
      const fill = h('display:block;height:100%;background:currentColor;transform-origin:0 50%;');
      track.append(fill);
      const box = h('display:inline-block;min-width:3em;');
      box.append(text, track);
      el.replaceChildren(box);
      return (p) => {
        const v = lerp(from, to, o.ease(p));
        fill.style.transform = `scaleX(${clamp(v / max)})`;
        text.textContent = o.format(v);
      };
    } },
    spark: { group: 'graphic', keep: true, ms: 1400, ease: easeInOut, make: (el, from, to, o) => {
      // Needs the real series in opts.data: the line is data, never decoration.
      const data = o.data && o.data.length > 1 ? o.data : [from, to];
      const lo = Math.min(...data), hi = Math.max(...data), n = data.length - 1;
      const pts = data.map((v, i) => [(i / n) * 100, 28 - ((v - lo) / (hi - lo || 1)) * 26]);
      el.innerHTML = '<span style="display:inline-block"><span></span>' +
        '<svg viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true" style="display:block;width:4em;height:1em">' +
        `<polyline points="${pts.map((q) => q.join(',')).join(' ')}" fill="none" stroke="currentColor" stroke-width="2" vector-effect="non-scaling-stroke"/></svg></span>`;
      const text = el.firstChild.firstChild, svg = el.querySelector('svg');
      return (p) => {
        const x = o.ease(p) * n, i = Math.min(n - 1, Math.floor(x));
        svg.style.clipPath = `inset(-10% ${100 - (x / n) * 100}% -10% 0)`;
        text.textContent = o.format(lerp(data[i], data[i + 1], x - i));
      };
    } },
    fill: { group: 'graphic', keep: true, ms: 1200, ease: easeInOut, make: (el, from, to, o) => {
      // The digits themselves fill up like a glass, to `to / max` of their height.
      const max = o.max || 100;
      const box = h(CELL), ghost = h('opacity:.2;', o.format(to)), ink = h(OVER, o.format(to));
      ink.setAttribute('aria-hidden', 'true');
      box.append(ghost, ink);
      el.replaceChildren(box);
      return (p) => {
        const v = lerp(from, to, o.ease(p));
        ink.style.clipPath = `inset(${(1 - clamp(v / max)) * 100}% 0 0 0)`;
      };
    } },
  };

  // ---------- running them ----------
  function create(el, name, from, to, opts) {
    const fx = effects[name];
    if (!fx) throw new Error(`Unknown effect "${name}". Use one of: ${Object.keys(effects).join(', ')}`);
    if (!Number.isFinite(from) || !Number.isFinite(to)) throw new TypeError('from and to must be finite numbers');
    const o = defaults(from, to, opts);
    o.ease = o.ease || fx.ease;
    el.style.fontVariantNumeric = 'tabular-nums'; // equal-width digits, or the number shakes
    let draw = null;
    return (p) => {
      p = clamp(p);
      if (p === 1 && !fx.keep) {
        // Land on plain text: exact value, selectable, nothing left behind.
        draw = null;
        el.textContent = o.format(to);
        return;
      }
      if (!draw) draw = fx.make(el, from, to, o); // rebuilt when a video seeks back
      draw(p);
    };
  }

  const running = new WeakMap();
  // The browser clock, for pages only. In a frame-by-frame render it would freeze or skip, so play() refuses.
  const nextFrame = (f) => root['requestAnimationFrame'](f);
  const reduced = () => root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Puts the moving copy and the readable copy in place, on the first frame unless motion is reduced.
  function mount(el, name, from, to, opts) {
    const o = Object.assign({}, opts);
    const job = running.get(el);
    if (job) job.stop();
    const final = defaults(from, to, o).format(to);
    const visual = document.createElement('span');
    const spoken = h('position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;', final);
    visual.setAttribute('aria-hidden', 'true'); // screen readers get the final value, not the spin
    const draw = create(visual, name, from, to, o);
    const fx = effects[name];
    el.replaceChildren(visual, spoken);
    el.style.fontVariantNumeric = 'tabular-nums';
    const land = () => {
      draw(1);
      if (!fx.keep) el.textContent = final;
      running.delete(el);
    };
    const still = reduced() && o.respectReducedMotion !== false;
    if (still) land(); else draw(0);
    return { draw, land, still, ms: o.duration ?? fx.ms };
  }

  // Plays once. Returns a promise: true when it landed, false when a newer play() replaced it.
  function play(el, name, from, to, opts) {
    if (root.__hyperframes || root.__hf) throw new Error('play() uses the browser clock. In HyperFrames use create() and draw(p) in an hf-seek listener.');
    const { draw, land, still, ms } = mount(el, name, from, to, opts);
    if (still) return Promise.resolve(true);
    return new Promise((resolve) => {
      let raf, start;
      const frame = (t) => {
        start = start ?? t;
        const p = ms > 0 ? (t - start) / ms : 1;
        if (p >= 1) { land(); resolve(true); return; }
        draw(p);
        raf = nextFrame(frame);
      };
      raf = nextFrame(frame);
      running.set(el, { stop: () => { cancelAnimationFrame(raf); resolve(false); } });
    });
  }

  // Plays the first time the element is on screen. Off screen the HTML keeps its real number; it goes to
  // the first frame as its edge enters, so nobody sees the final value snap back.
  function playOnView(el, name, from, to, opts) {
    const o = Object.assign({ threshold: 0.6 }, opts);
    return new Promise((resolve) => {
      let ready = false;
      const io = new IntersectionObserver((entries) => {
        const e = entries[entries.length - 1];
        if (!e.isIntersecting) return;
        if (e.intersectionRatio >= o.threshold) {
          io.disconnect();
          resolve(play(el, name, from, to, o));
        } else if (!ready) {
          ready = true;
          mount(el, name, from, to, o);
        }
      }, { threshold: [0, o.threshold] });
      io.observe(el);
    });
  }

  // The same text the effects land on, for the first render or the server.
  const format = (value, opts) => defaults(value, value, opts).format(value);

  const api = { effects, create, play, playOnView, format };
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.NumberFX = api;
})(typeof window !== 'undefined' ? window : globalThis);
