# animated-numbers

Skill that helps Claude choose and build the right animation for a number: 24 effects, a guide to 11 open source libraries, and rules so the number stays exact, readable and accessible. For dashboards, landing pages and videos.

```bash
/plugin marketplace add marcosvb1/smooth-operator
/plugin install animated-numbers@smooth-operator
```

Any agent that reads Agent Skills: `npx skills add marcosvb1/smooth-operator --skill animated-numbers`.

Then ask: "animate this KPI when it updates", "count up the hero stats on scroll", "make an odometer for the video", "NumberFlow or CountUp for this page?".

## What's inside

| File | What it is |
| --- | --- |
| `SKILL.md` | Which effect for which situation, which tool, the rules and the checks |
| `assets/number-effects.js` | The 24 effects, no dependencies, about 7 kB gzipped before minifying. Each one is a function of progress, so the same code runs in a page and in a frame-by-frame video |
| `assets/number-effects.mjs` | Entry for `import` |
| `assets/gallery.html` | All effects side by side, with your own values and formats. Open it in a browser |
| `references/effects.md` | What each effect communicates, when to use and avoid it, options, React |
| `references/libraries.md` | NumberFlow, Torph, CountUp.js, Motion and others: size, license, reduced motion, known problems |
| `assets/hyperframes/` | Vertical video template for HyperFrames, with four numbers ready to edit |
| `references/video.md` | Numbers in a HyperFrames video, and how to direct a number on screen |

## Test

`node tests/check_effects.js` (needs Playwright) checks every effect in a real browser: exact final value, no width jump when it lands, repeatable frames, reduced motion, interruption.
