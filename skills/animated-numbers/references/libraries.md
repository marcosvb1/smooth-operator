# Libraries

Checked on 2026-12-27: versions, licenses and weekly downloads from npm; size measured by bundling one import with esbuild (minified, gzipped, React excluded); behaviour of all but `@pqina/flip` and `animejs` tested in Chromium by going from 999 to 1,284 with and without `prefers-reduced-motion: reduce`. Check the current version before quoting any of it.

| Library | Version | License | Weekly downloads | Size | For | Reduced motion |
| --- | --- | --- | --- | --- | --- | --- |
| `number-flow`, `@number-flow/react` | 0.6.2 | MIT | 3.4M, 3.2M | 5 to 6 kB | React, Vue, Svelte, plain JS | Built in |
| `torph` | 0.2.0 | MIT | 460K | 20 kB | React, Vue, Svelte, plain JS | Built in |
| `countup.js` | 2.10.1 | MIT | 930K | 2 kB | Any | **Not handled** |
| `motion` (`animate`) | 15.0.3 | MIT | 37M | 30 kB | Any | **Not handled** by `animate()` |
| `slot-text` | 0.3.4 | MIT | 84K | 3 kB | React, Vue, Solid, Svelte, plain JS | **Not handled** |
| `calligraph` | 1.4.1 | MIT | 23K | 68 kB with Motion | React | **Not handled** |
| `react-slot-counter` | 3.3.3 | MIT | 30K | 5 kB | React | **Not handled** |
| `react-flip-numbers` | 4.0.0 | MIT | 15K | 4 kB | React | **Not handled** |
| `use-scramble` | 2.2.15 | MIT | 25K | 1 kB | React | Built in |
| `@pqina/flip` | 1.8.4 | MIT | 12K | 18 kB | Plain JS | No support found in its code |
| `animejs` | 5.1.0 | MIT | 1.1M | 14 kB | Any | Not tested |

"Not handled" is a reason to wrap the library, not to reject it:

```js
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (calm) el.textContent = format(value); else startAnimation();
```

GSAP can also count (27 kB), but its npm package declares its own "no charge" license, not an open source one. Read gsap.com/standard-license before using it in a product that competes with it. The original `odometer` package (HubSpot) is 0.4.8 and works, but its design dates from 2013; prefer Torph's `odometer` or the one in this skill.

## NumberFlow: the default for apps

Rolls digits, animates separators, currency and width, survives interruption, formats with `Intl`.

```jsx
import NumberFlow, { NumberFlowGroup, continuous } from '@number-flow/react';

<NumberFlow value={total} locales="en-US" format={{ style: 'currency', currency: 'USD' }} />

// Values that change together share one layout animation
<NumberFlowGroup>
  <NumberFlow value={price} format={{ style: 'currency', currency: 'USD' }} />
  <NumberFlow value={change} format={{ style: 'percent', signDisplay: 'always' }} trend={0} />
</NumberFlowGroup>
```

Plain JS:

```html
<number-flow id="n"></number-flow>
<script type="module">
  import 'number-flow';
  const n = document.getElementById('n');
  n.format = { style: 'currency', currency: 'USD' };
  n.update(999);
  n.update(1284);
</script>
```

- Timing: `transformTiming`, `spinTiming`, `opacityTiming` (Web Animations options). `trend` forces the direction. `plugins={[continuous]}` makes digits pass through the values in between.
- It does not animate on mount: render the start value, then update.
- It draws in shadow DOM, so `textContent` is empty. Tests must read the accessibility tree or your own state.
- It runs on the browser clock, so it does not suit video rendered frame by frame.

## Torph: numbers and words, many looks

Morphs any text and has a plugin per look: `countup`, `odometer`, `slot`, `roll`, `flap`, `scramble`, `trend`, `mask`, `blur`, `wave`, `typewriter`.

```jsx
import { TextMorph } from 'torph/react';
import { odometer } from 'torph/plugins/odometer';

<TextMorph plugins={[odometer()]}>{total.toLocaleString('en-US')}</TextMorph>
```

- `flap()` turns through letters too. For numbers, pass digits: `flap({ glyphs: '0123456789' })`.
- Version 0.x: pin it, the API can change between minors.

## CountUp.js: only counting

```js
import { CountUp } from 'countup.js';
const c = new CountUp(el, 48250, { duration: 1.4, autoAnimate: true, autoAnimateOnce: true });
if (c.error) el.textContent = '48,250';
```

- `autoAnimate` waits until the element is visible; do not call `start()` too. The older `enableScrollSpy` is deprecated.
- It does not use `Intl`: set `separator`, `decimal` and `prefix`, or pass `formattingFn`.

## Motion: when it is already there

```js
import { animate } from 'motion';
const nf = new Intl.NumberFormat('en-US');
animate(999, 1284, { duration: 1.2, ease: 'easeOut', onUpdate: (v) => (el.textContent = nf.format(Math.round(v))) });
```

Not worth 30 kB only for a counter.

## The specialised ones

- **slot-text**: `slotText(el, 'Copy').set('Copied')`, or `flash()` to go back by itself. Needs `slot-text/style.css`. Good for buttons whose label includes a number.
- **Calligraph**: `<Calligraph variant="number">1,284</Calligraph>`, with `variant="slots"` for a spin. Reasonable when the app already ships Motion.
- **react-slot-counter**: `<SlotCounter value="1,284" />`. The final DOM keeps the dummy digits, so a screen reader may read them: add your own label and hide the component with `aria-hidden`.
- **react-flip-numbers**: `<FlipNumbers play numbers="1,284" fontSize={40} color="#111" />`. A 3D cube, not a split-flap board.
- **use-scramble**: for digits only, use `useScramble({ text, range: [48, 57], overdrive: false })`.
- **@pqina/flip**: real split-flap. Its README explains the `aria-hidden` and `aria-label` setup, which you must do yourself.
