# Effects catalog

24 effects, all implemented in `assets/number-effects.js` under these names. "Library" says where to get the same effect ready-made; a blank means the file here is the shortest route.

## Contents

- [Count](#count), [Roll](#roll), [Swap](#swap), [Text](#text), [Signal](#signal), [Graphic](#graphic)
- [Using number-effects.js](#using-number-effectsjs): options, React, adding an effect

## Count

The value passes through the numbers in between. Says "this is how much".

| Effect | What it looks like | Use | Avoid | Library |
| --- | --- | --- | --- | --- |
| `count` | Fast start, slow landing | Totals, hero stats | Small ranges (0 to 4): it reads as a glitch | CountUp.js, Motion `animate`, Torph `countup` |
| `steps` | Jumps in 8 blocks | Scores, retro or mechanical look | Precise values | |
| `overshoot` | Passes the target and settles | Games, playful wins | Money, health, any figure where a wrong value on screen matters | Motion spring |

## Roll

Digits travel on a wheel. Says "it changed", and the direction says which way.

| Effect | What it looks like | Use | Avoid | Library |
| --- | --- | --- | --- | --- |
| `roll` | Each digit turns to its new value | A KPI that just updated | Updates several times a second | NumberFlow |
| `slot` | Extra spins, stops from left to right | Prize, reveal, video | Data people are waiting for | react-slot-counter, Calligraph `slots` |
| `odometer` | Mechanical carry: a wheel moves when the one beside it passes 9 | Running totals, distance, usage | Negative or compact ("1.2K") numbers: falls back to `count` | Torph `odometer` |
| `ticker` | Only the changed characters slide, up or down | Prices, carts, live values. The best default for UI | | NumberFlow, slot-text |

## Swap

Old number out, new number in, nothing in between. Says "now it is this one".

| Effect | What it looks like | Use | Avoid | Library |
| --- | --- | --- | --- | --- |
| `fade` | Out, then in | Dense UI, the quiet default | When the direction matters | |
| `slide` | The whole number slides | Steppers, pages, dates | Long numbers with one changed digit: use `ticker` | slot-text |
| `blur` | Crossfade through blur | Soft, premium look | Many at once: blur is costly to paint | Torph `blur` |
| `pop` | New number scales in | Badges, small counts | Body text | |
| `wipe` | An edge crosses and reveals | Titles, video captions | Small sizes | Torph `mask` |
| `cube` | Two faces of a turning cube | One big number, video | Dashboards | react-flip-numbers |
| `flap` | Departure board | Countdowns, launches | Values changing faster than once a second | @pqina/flip, Torph `flap` |

## Text

The number behaves like type. Says "look at this" more than "this changed".

| Effect | What it looks like | Use | Avoid | Library |
| --- | --- | --- | --- | --- |
| `scramble` | Random digits lock from left to right | Codes, tech look | Money and statistics: it shows wrong values. Ignores the old value | use-scramble, Torph `scramble` |
| `typewriter` | Digits typed one by one | Terminal look, captions | Updates: ignores the old value | Torph `typewriter` |
| `cascade` | Digits rise and fade in one after another | First appearance of a stat | Updates: ignores the old value | |
| `wave` | A hop runs through the digits | Milestone, celebration | Repeating often | Torph `wave` |

## Signal

The number lands at once and something around it marks the change. The right group when reading speed matters.

| Effect | What it looks like | Use | Avoid | Library |
| --- | --- | --- | --- | --- |
| `flash` | Background tint that fades | Tables, live dashboards, trading | As the only signal: colour alone fails colour-blind readers, so add a sign or an arrow | Torph `trend` |
| `delta` | "+300" floats beside the number | Points, cart, inventory | Tight layouts: it needs room on the right | |

Set `up` and `down` colours when a rise is bad (cost, churn, latency).

## Graphic

Number and shape move on the same clock (in `fill` the text stays on the final value and only the ink rises). The shape stays at the end.

| Effect | What it looks like | Use | Avoid | Needs |
| --- | --- | --- | --- | --- |
| `ring` | Arc closes around the number | Share of a goal | Values above 100% | `max` |
| `bar` | Bar grows under the number | Quota, progress | | `max` |
| `spark` | Line is drawn while the number follows it | A total with its history | Without the real series | `data` |
| `fill` | The digits fill up like a glass | One poster-size percentage | Small sizes | `max` |

## Using number-effects.js

`play(el, effect, from, to, options)` runs now and returns a promise (`true` when it landed, `false` when a newer `play` on the same element replaced it). `playOnView` takes the same arguments and runs the first time the element is on screen; the real number stays in place until its edge enters the viewport. `format(value, options)` returns the text an effect lands on. `create` returns `draw(p)` for full control.

| Option | Default | |
| --- | --- | --- |
| `duration` | per effect | ms |
| `locale`, `intl` | browser locale | Passed to `Intl.NumberFormat`, e.g. `{ style: 'currency', currency: 'BRL' }` |
| `decimals` | the most that `from` or `to` has | Fixed during the animation. Set it to 2 for money and to 0 for compact notation |
| `format` | | Your own `(n) => string`, instead of `locale` and `intl` |
| `ease` | per effect | `(p) => p` |
| `max` | 100 | Full scale for `ring`, `bar` and `fill`. For a fraction such as 0.72 shown as 72%, set `max: 1` |
| `data` | | The real series, for `spark` |
| `respectReducedMotion` | `true` | Leave it on. Turn it off only where the user chose to see the motion, such as a demo |
| `steps`, `turns` | 8, 2 | For `steps` and `slot` |
| `up`, `down` | green, red | For `flash` and `delta` |
| `threshold` | 0.6 | For `playOnView` |

`play` handles reduced motion, tabular digits and the screen reader copy. If you use `create` in a page, those three are yours. With `create`, web fonts must be loaded first, because widths are measured on the first draw.

A new `play` starts from the `from` you pass, not from the digits on screen mid-animation. For values that change many times a second, NumberFlow handles interruption better.

### React

The number is in the first render, so it works on the server. React must not re-render the text, which is why it is kept in state.

```jsx
import { useEffect, useRef, useState } from 'react';
import NumberFX from './number-effects.mjs';

export function AnimatedNumber({ value, effect = 'ticker', ...opts }) {
  const ref = useRef(null);
  const shown = useRef(value);
  const [first] = useState(() => NumberFX.format(value, { locale: 'en-US', ...opts }));
  useEffect(() => {
    if (shown.current === value) return;
    NumberFX.play(ref.current, effect, shown.current, value, { locale: 'en-US', ...opts });
    shown.current = value;
  }, [value]);
  return <span ref={ref}>{first}</span>;
}
```

`number-effects.js` is a browser global and CommonJS. For `import`, copy `number-effects.mjs` beside it: it works in native ES modules, Vite and other bundlers.

### Adding an effect

Add an entry to `effects`: `{ group, ms, ease, make(el, from, to, o) }`, where `make` builds the DOM and returns `draw(p)`. Keep `draw` a pure function of `p`: no timers, no `Math.random()` (use `noise`), nothing carried over from the previous frame. Then run `node tests/check_effects.js`, which tests every registered effect.
