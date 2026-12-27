# Numbers in video

A video renderer asks for frame 37, then maybe frame 12, and takes a screenshot. Anything that runs on the browser clock (CSS transitions, NumberFlow, CountUp, `requestAnimationFrame`) comes out frozen, skipped or different on each render. The number has to be a function of the frame.

`NumberFX.create(el, effect, from, to, options)` returns `draw(p)`, which is exactly that: the same `p` always gives the same picture, in any order.

```js
const draw = NumberFX.create(el, 'odometer', 0, 48250, { locale: 'en-US' });
draw((frame - startFrame) / lengthInFrames); // values below 0 and above 1 are clamped
```

Before the first `draw`: put the element in the page, set its final font size, and wait for `document.fonts.ready`, because widths are measured then.

## Remotion

```jsx
import { useLayoutEffect, useRef } from 'react';
import { useCurrentFrame } from 'remotion';
import NumberFX from './number-effects.mjs';

export function FrameNumber({ from, to, effect = 'odometer', start = 0, length = 45, ...opts }) {
  const frame = useCurrentFrame();
  const ref = useRef(null);
  const draw = useRef(null);
  useLayoutEffect(() => {
    draw.current ??= NumberFX.create(ref.current, effect, from, to, { locale: 'en-US', ...opts });
    draw.current((frame - start) / length);
  }, [frame]);
  return <span ref={ref} />;
}
```

`from`, `to`, `effect` and the options are read once; to change them, give the component a new `key`. Load the font with `@remotion/google-fonts` or `delayRender` so it is ready on the first frame. Remotion is free for individuals and small companies, and larger ones need a paid license: check remotion.dev/license.

## Any other renderer

For HyperFrames, a GSAP timeline, or Playwright screenshots joined by ffmpeg, call `draw(p)` from whatever sets the time:

```js
const clock = { p: 0 };
draw(0); // the first frame, shown until the tween starts
timeline.to(clock, { p: 1, duration: 1.5, ease: 'none', onUpdate: () => draw(clock.p) }, 2); // starts at 2 s
```

Keep that outer ease linear; the effect already has its own.

## Directing the number

These are starting points, not laws.

- **Read time wins.** Move for 1 to 2 seconds, then hold the final number for at least 1 second, longer if there is a label to read.
- **Say it when it lands.** Put the landing on the beat or on the word in the narration, not the start.
- **Big and alone.** In a vertical video the number takes most of the width, with one short label. Two moving numbers at once compete.
- **Fast wheels flicker.** At 30 fps the last digit of a long `odometer` blurs into noise. Animate a rounded number (0 to 48 with `format: (n) => Math.round(n) + 'K'`, using `count` or `ticker`), use `slot`, or count in larger `steps`.
- **Start from something true.** Go from last year's number to this year's when the change is the story. Starting at 0 says only "big".
- **Still frame test.** The final frame must work as a thumbnail, with the unit and the source.
