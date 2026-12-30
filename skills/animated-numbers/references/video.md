# Numbers in video

A video renderer asks for frame 37, then maybe frame 12, and takes a screenshot. Anything that runs on the browser clock (CSS transitions, NumberFlow, CountUp, `requestAnimationFrame`) comes out frozen, skipped or different on each render. The number has to be a function of the frame.

`NumberFX.create(el, effect, from, to, options)` returns `draw(p)`, which is exactly that: the same `p` always gives the same picture, in any order.

```js
const draw = NumberFX.create(el, 'odometer', 0, 48250, { locale: 'en-US' });
draw((frame - startFrame) / lengthInFrames); // values below 0 and above 1 are clamped
```

Before the first `draw`: put the element in the page, set its final font size, and wait for `document.fonts.ready`, because widths are measured then.

## HyperFrames

[HyperFrames](https://github.com/heygen-com/hyperframes) (Apache-2.0) renders an HTML page to MP4 and is the renderer this skill uses. Tested with version 0.10.79: `check` passes and the MP4 comes out with every number on its exact value.

Start from the template, a vertical 1080 x 1920 video with four numbers (`odometer`, `slot`, `flap`, `ring`):

```bash
mkdir my-video
cp <this skill>/assets/hyperframes/index.html <this skill>/assets/number-effects.js my-video/
npx hyperframes check my-video
npx hyperframes render my-video --output numbers.mp4
```

Edit the `NUMBERS` list (element, effect, from, to, `start` and `length` in seconds of the whole video), the labels, and each clip's `data-start` and `data-duration`. Its sample values are placeholders: replace all of them.

To add numbers to an existing composition, these are the parts that matter:

```html
<div id="total" class="clip" data-start="2" data-duration="4" data-track-index="1"
     data-layout-allow-overflow data-layout-allow-overlap></div>
<script src="number-effects.js"></script>
<script>
  let draw = null, now = 0;
  const renderAt = (t) => { now = t; if (draw) draw((t - 2.2) / 1.6); }; // starts at 2.2 s, moves for 1.6 s
  window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
  const ready = document.fonts.ready.then(() => {
    draw = NumberFX.create(document.getElementById('total'), 'odometer', 0, 48250, { locale: 'en-US' });
    renderAt(now);
  });
  window.__hf = window.__hf || {};
  (window.__hf.buildReady = window.__hf.buildReady || {})['total'] = ready; // the render waits for the font
</script>
```

- `create` only. `play` and `playOnView` use the browser clock and throw an error inside HyperFrames.
- If the composition has no GSAP timeline, put `data-no-timeline` and `data-duration` on the root, as the template does. If it has one, leave the timeline as it is; `hf-seek` works beside it.
- `e.detail.time` is the time of the whole video, also for a clip that starts later.
- The two `data-layout` marks tell `check` that digits overlap and leave their window on purpose. `check` may also warn `line_unread` on a rolling number, because it reads the hidden digits as words; judge the reading time by the final number instead.
- With the HyperFrames skills installed, follow them for story, sound and rendering, and use this file only for the number.

## Directing the number

These are starting points, not laws.

- **Read time wins.** Move for 1.2 to 1.6 seconds, then hold the final number for at least 1 second, longer if there is a label to read.
- **Say it when it lands.** Put the landing on the beat or on the word in the narration, not the start.
- **Big and alone.** In a vertical video the number takes most of the width, with one short label. Two moving numbers at once compete.
- **Fast wheels flicker.** At 30 frames per second the last digit of a long `odometer` blurs into noise. Animate a rounded number (0 to 48 with `format: (n) => Math.round(n) + 'K'`, using `count` or `ticker`), use `slot`, or count in larger `steps`.
- **Start from something true.** Go from last year's number to this year's when the change is the story. Starting at 0 says only "big".
- **Still frame test.** The final frame must work as a thumbnail, with the unit and the source.
