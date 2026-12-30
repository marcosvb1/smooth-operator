---
name: animated-numbers
description: "Picks and builds the right animation for a number on screen: count-up, odometer, rolling digits, slot machine, split-flap, live ticker, scramble, progress ring and more, for dashboards, landing pages and videos, with a ready dependency-free file or the best open source library. Use when the user asks to animate a number, stat, KPI, price, counter, countdown, score or percentage: \"count up when it scrolls into view\", \"make the digits roll\", \"NumberFlow or CountUp?\", \"odometer effect\", \"anima esse número\", \"contador animado\". Also use to fix one that jitters, shifts the layout, gets stuck at 0 or ignores reduced motion. Not for formatting a static number or animating chart axes and marks."
---

# Animated numbers

A number moves for one of three reasons: it **changed**, it is being **revealed**, or it is the **subject of a video shot**. Name the reason first; it decides the effect, the duration and the tool. If none applies, leave the number still and say so.

## 1. Pick the effect

| Situation | Default | Alternatives | Duration |
| --- | --- | --- | --- |
| Live value in a dashboard, price, cart total | `ticker` | `roll` | 300 to 500 ms |
| Many values at once, table cells | `flash` | `fade` | under 1 s, number lands at once |
| User changed it (stepper, plan toggle, date) | `slide` | `ticker` | 200 to 400 ms |
| Hero stat on a landing page | `count` | `cascade`, `odometer` | 1 to 1.6 s, once |
| Share of a goal | `ring` or `bar` | `fill` | 1 to 1.2 s |
| Running total: distance, usage, donations | `odometer` | `count` | 1.2 to 2 s |
| Countdown, departure, launch | `flap` | `slide` | under 1 s per tick |
| Prize, draw, reveal | `slot` | `scramble` | 1.5 to 2.5 s |
| Points earned, badge | `delta`, `pop` | `wave`, `overshoot` | 0.4 to 1.4 s |
| Big number in a video | `odometer`, `count` | `slot`, `cube`, `wipe` | 1 to 2 s, then hold 1 s or more |

These durations are starting points; adjust them to the product. All 24 effects, with what each one communicates and when to avoid it, are in [references/effects.md](references/effects.md). Read it when the table does not settle the choice or the user wants options. To let the user choose by eye, open or share `assets/gallery.html` (keep `number-effects.js` beside it).

## 2. Pick the tool

Use what the project already has before adding anything: check `package.json` for `number-flow`, `motion`, `gsap`, `torph`, `countup.js`.

| Case | Tool |
| --- | --- |
| React, Vue or Svelte app with values that keep changing | **NumberFlow** |
| Only a count-up on a page | `count` from `number-effects.js`, or **CountUp.js** |
| Numbers mixed with words that also change | **Torph** |
| Plain HTML, an artifact, or an effect no library has | `assets/number-effects.js` |
| Video | **HyperFrames** with `assets/number-effects.js`: start from `assets/hyperframes/`, see [references/video.md](references/video.md) |

Versions, sizes, licenses and known problems for 11 libraries, with snippets for the main ones, are in [references/libraries.md](references/libraries.md). Read it before installing or recommending one.

`number-effects.js` in short (copy it into the project, with `number-effects.mjs` if you import it as a module; the full options are in effects.md):

```html
<strong id="users">48,250</strong>
<script src="number-effects.js"></script>
<script>
  NumberFX.playOnView(document.getElementById('users'), 'count', 0, 48250, { locale: 'en-US' });
</script>
```

```js
NumberFX.play(el, 'ticker', 1284, 1291);            // now
const draw = NumberFX.create(el, 'odometer', 0, 48250);
draw(0.4);                                          // the frame at 40% of the time, for video
```

## 3. Rules that hold for every effect

1. **The real number is in the HTML.** Render the final value on the server or in the markup, and let the script animate it. A page with `0` in the markup shows 0 to search engines, to people without JavaScript and whenever the script fails.
2. **It lands on the exact value**, formatted the same as at rest. Never leave a rounded or eased approximation.
3. **Equal-width digits.** `font-variant-numeric: tabular-nums`, with the decimals fixed for the whole animation. Without this the number shakes.
4. **No layout shift.** Reserve the final width, or let the width animate along with the digits; nothing around it should jump. `count` grows as it gains digits: in running text or beside other elements, give it `display: inline-block; min-width: 6ch` (its final length).
5. **Reduced motion shows the final value at once.** Several popular libraries do not do this by themselves (see libraries.md), so check instead of assuming.
6. **Screen readers hear the final value once**, not every frame. Hide the moving copy with `aria-hidden` and keep one readable copy. Do not put `aria-live` on the moving element.
7. **Format with `Intl.NumberFormat`** and the user's locale and currency; never glue separators by hand.
8. **The motion does not lie.** Rolling up means the value rose. Money, health and legal figures never overshoot or pass through random digits. Do not invent a stat, a "live" counter or a fake increase to have something to animate: ask for the real number, or mark the placeholder clearly.
9. **Updates may arrive mid-animation.** Start from what is on screen or cancel cleanly, never queue. If data arrives faster than the animation lasts, shorten it or drop the animation.
10. **One loud number per view.** If everything moves, nothing is noticed.

## 4. Check before delivering

Run it and look at it; reading the code does not show jitter. With a browser available:

- Capture the start, the middle and the end. The end must equal the formatted value.
- Try a change in digit count (999 to 1,000 and back), a decrease, zero, and the largest real value.
- Emulate `prefers-reduced-motion: reduce`: the final value must be there immediately.
- Trigger a second update halfway through the first.
- On a landing page, reload with JavaScript off: the number must still be right.

Without a browser, say which of these you could not check. Then tell the user which effect you chose, why in one sentence, and one alternative worth trying.
