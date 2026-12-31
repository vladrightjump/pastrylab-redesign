# 3. Glazura (the glaze)

![Opening screen](../preview/3-glazura.jpg)

Choose a colour, press on the cake and hold: liquid glaze pours over a real photo. The colour you choose repaints the page. As you scroll, the glaze runs down the screen and becomes the next section.

## Run it

No build and no install. From the repository root:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000/3-glazura/. The folder has everything the page needs, so you can also upload it alone to any static host.

Use a server, as above. Opened as a file, the browser blocks the images that the glaze effect needs.

## Sections

| Section | Anchor | What it does |
|---|---|---|
| Opening | `#acasa` | Pour glaze on the cake, in six colours. |
| Entremet | `#entremet` | Three cakes in cross-section. The next one pours down over the last. |
| Arome | `#arome` | Ten cross-sections as a fan that widens under the pointer. |
| Bento | `#bento` | A jelly you can poke, in four shapes, with weight and price. |
| Gallery | none | Glaze, drapes, ruffles and flame, in three columns. |
| Irina | `#zahar` | Falling powdered sugar that you can blow away with the pointer. |
| Cursuri | `#cursuri` | The masterclass cakes. |
| Comandă | `#comanda` | Order form with a live estimate. |

## Look

| Glaze | Key | Colour |
|---|---|---|
| Mango | `mango` | `#ffa50f` |
| Ciocolată | `ciocolata` | `#43190f` |
| Vișină | `visina` | `#b0122f` |
| Fistic | `fistic` | `#9dbb45` |
| Afine | `afine` | `#43318f` |
| Caramel | `caramel` | `#d97b22` |

Type: Tenor Sans for titles, Onest for text.

## Files

- `index.html`: all the text.
- `style.css`: this design only, with the page colours for each glaze under `[data-g]`. Breakpoint at 820 px.
- `glazura.js`: the liquid glaze on the cake.
- `licoare.js`: the thick, shiny edge of the glaze everywhere else: the flood, the drips between sections and the change of entremet.
- `app.js`: flooding, drips between sections, flavour fan, jelly and sugar.
- `base.css`: buttons, form, header and footer (shared).
- `miscare.js`: springs, scroll progress and rails (shared).
- `comanda.js`: prices, flavours and the order form (shared).
- `img/`: `cake.webp` is the opening cake, `mask.webp` tells the glaze where it may run, `strat-*` are the cross-sections.
- `fonts/`: Tenor Sans, Onest and their licence.

`base.css`, `miscare.js` and `comanda.js` are identical in designs 2, 3 and 4. If you change one, copy it to the other two folders.

## How the glaze works

The cake is a normal photo. `glazura.js` keeps 150 columns of glaze around it, each running down at its own speed. It draws them on a hidden canvas, and a small WebGL2 shader adds the light, thickness and shadow. The positions are measured on this photo, so **a different cake photo needs a new `mask.webp` and new numbers in the `at` function**.

The rest of the page uses `licoare.js`. One hidden WebGL2 canvas draws every drip as a rounded shape with light, a darker rim and a soft shadow, and copies it to the place where it is needed. The flat part keeps the exact glaze colour, so it meets the next section without a line.

If the browser has no WebGL2, the cake shows without glaze, the drips are flat shapes, and the rest of the page still works.

## Prices

Taken from pastrylab.md on 30 December 2026.

| Cake | Price |
|---|---|
| Clasic | 750 lei/kg |
| Entremet | 1.000 lei/kg |
| Bento, 400–500 g | 450 lei |
| Bento, 700–800 g | 750 lei |
| Bento entremet, Stea or Inimă, 410 g | 500 lei |
| Bento entremet, Floare, 480 g | 550 lei |
| Bento entremet, Pătrat, 600 g | 650 lei |

Change them in `comanda.js` (`TYPES` and `BENTO`). The entremet shapes are in `FO` in `app.js`. Prices written in the text are in `index.html`.

## Common changes

- **Glaze colour:** change `HEX` and `NAME` in `app.js`, the matching `[data-g]` colours in `style.css`, and the swatch in `index.html`.
- **Flavour:** edit `FL` in `comanda.js`, the button in `#evantai` in `index.html`, and add `img/strat-<key>.jpg`.
- **Jelly shape:** add it to `SH`, `FO` and `FN` in `app.js`, and an option in `index.html`.

### Flavour keys

| Key | Name on the page |
|---|---|
| `visina` | Vișină și stracciatella |
| `redvelvet` | Red Velvet |
| `snickers` | Snickers |
| `padurea` | Pădurea Neagră cu vișine |
| `piersici` | Meile cu piersici |
| `caramela` | Meile cu caramelă sărată |
| `bounty` | Tropic Bounty |
| `vanilie` | Vanilie cu fructe de pădure |
| `medovik` | Medovik caramelizat |
| `ciocolata` | Ciocolată cu lapte |

## Order form

The form sends nothing and stores nothing. It works out an estimate and writes a message in Romanian. The visitor copies it to Instagram or reads it out on the phone. If the browser blocks copying, the text is selected instead. "Vreau glazura asta" adds the chosen glaze to the message.

"Vreau forma asta" adds the shape and its weight to the message, and the form shows the price of that shape. The size list is hidden, because each shape has one size.

## Accessibility

- With reduced motion switched on, the glaze appears already poured, there is no flooding, and the sugar does not fall.
- Animation stops when its section is off screen.
- Colours, cakes and shapes are real radio buttons, so they work with the keyboard.
