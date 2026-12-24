# Ways Down

**[Open it](https://tringytrongy.github.io/ways-down/)**

![People walking down a stepwell, each leaving a coloured line](media/ways-down.gif)

A stepwell you can turn in the sun, and one question: how many different ways are there to walk down to the water?

For a well with 13 storeys and 4,368 steps, the answer is **81,329,213,300,067,532,800**. Try one every second and you need 187 times the age of the universe.

## Why so many

Three walls have stairs. On the top storey each wall has 13 pairs of flights, one storey down it has 12, and at the bottom it has 1. Each time you pick a pair and then left or right. That is 78 choices, then 72, then 66, down to 6. Multiplied together it is 6¹³ × 13!.

The rule I counted by: go down one storey at a time, never climb back up, and two walks are different if any flight is different. The long way round a ledge does not count as a new walk.

## Things to do

- Send someone down. They wear a colour and leave a line behind them.
- Raise the water. Every storey that goes under takes its choices with it. With twelve under water, 78 routes are left and one button sends somebody down every one of them.
- Move the sun. The shadows are worked out from the real shape, not painted on.
- Drag to walk round the rim, or use the slider.

## How it works

Everything you see is a box: 4,849 of them for the stone. They are drawn in one go with WebGL 2, lit by one sun, with a shadow map. No 3D library and no build step.

- `src/well.js` has the shape, the routes and the counting, and does not know about the screen.
- `src/view.js` draws it.
- `src/app.js` is the page.

## What it is not

- It is not Chand Baori. It is after it: that one is in Abhaneri, Rajasthan, and has about 3,500 steps over 13 storeys. I gave every storey a tidy number of stairs, so the number is for my well only.
- The side nearest to you has plain pillars. The real pavilion is far richer.
- The people pick stairs close to them more often than far ones. They are a sample to look at, not an even one.
- The sun moves in a simple arc from your right to your left, as it does when you face north in India. It is not worked out for a date or a place.
- The people walk through each other.
- I have checked it in Chromium on a PC, not on a real phone and not with a screen reader.

## Run it

```
node serve.js
npm test
```

Ten tests. They check the number against 6¹³ × 13!, count the small cases one route at a time, and walk people down random routes to see that their feet are always on stone and nobody hits their head.

## Credits

Facts from Wikipedia on [Chand Baori](https://en.wikipedia.org/wiki/Chand_Baori), [stepwells](https://en.wikipedia.org/wiki/Stepwell) and [the age of the universe](https://en.wikipedia.org/wiki/Age_of_the_universe). Fonts: Rozha One and Mukta, both under the SIL Open Font License (see `fonts/`). Code under the MIT licence. Built with Claude Code.
