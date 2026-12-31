# Pastry Lab redesign

Four home page designs for [pastrylab.md](https://pastrylab.md/), the cake studio of Irina Popovici in Chișinău. Plain HTML, CSS and JavaScript. Page copy is in Romanian.

**See them live: https://vladrightjump.github.io/pastrylab-redesign/**

| | Design | What moves |
|---|---|---|
| ![](preview/1-taietura.jpg) | [1. Tăietura](1-taietura/) (the cut) | The first screen is sliced like a cake. The halves part on scroll and show the real layers, and crumbs fall out of the cut. |
| ![](preview/2-defileu.jpg) | [2. Defileu](2-defileu/) (the runway) | Real cakes walk towards you on a glossy, spotlit runway, and each one opens a new colour. The candy bar can be picked up and thrown. |
| ![](preview/3-glazura.jpg) | [3. Glazura](3-glazura/) (the glaze) | Hold to pour liquid glaze over a real cake. The glaze you choose repaints the page. |
| ![](preview/4-felia.jpg) | [4. Felia](4-felia/) (the slice) | A 3D cake to spin, cut, fill and decorate, with a live price. |

Each design has its own README with sections, colours, prices and how to change them: [Tăietura](1-taietura/README.md), [Defileu](2-defileu/README.md), [Glazura](3-glazura/README.md), [Felia](4-felia/README.md).

## View it

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000. The live site runs on GitHub Pages from the `main` branch, root folder, so every push to `main` updates it.

## What is where

- `1-taietura/` to `4-felia/`: each folder is a complete page and can be hosted alone.
- `miscare.js` (designs 2 to 4): the shared motion system. Springs, scroll progress, drag rails and throwing.
- `comanda.js`: prices, flavours and the order form. `base.css`: shared controls. `miscare.js`, `comanda.js` and `base.css` are the same in designs 2 to 4, so change all three copies.
- `4-felia/src/`: source of the 3D cake. Build steps are in [its README](4-felia/README.md#rebuild-the-3d-cake).
- `elyx/`: design system and screens for [Elyx](https://elyx.design). Open `index.elyx`, or the packed `pastrylab.elz`. See [its README](elyx/readme.md).
- `mockups/`: pictures of the Elyx screens.

The order form sends nothing. It writes a message the visitor copies or reads out on the phone.

## Motion rules

- Every moving thing answers a hand or the scroll. Nothing loops on its own to fill space.
- Springs carry the speed of the gesture and can be caught mid-way.
- With reduced motion switched on, pages jump straight to the end state.
- The 3D cake loads after the page and has a still picture in its place until then.

## Check before launch

- Confirm the phone number for orders with the studio.
- Dates for the next masterclass.
- Prices are the ones listed on pastrylab.md on 30 December 2026.

## Credits and licences

Photos, logo and brand belong to Pastry Lab by Irina Popovici and are not licensed for reuse. Jost, Onest, Unbounded, Tenor Sans and Gabarito are under the SIL Open Font License. three.js is under the MIT License.
