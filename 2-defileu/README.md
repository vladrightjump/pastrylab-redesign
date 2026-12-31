# 2. Defileu (the runway)

![Opening screen](../preview/2-defileu.jpg)

A fashion show for cakes. Each cake walks down the runway towards you as you scroll. A spotlight opens a new colour behind it, and cameras flash when it stops.

This is the loudest of the four designs: very large type, one strong colour per cake, and a candy bar you can pick up and throw.

## Run it

No build and no install. From the repository root:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000/2-defileu/. The folder has everything the page needs, so you can also upload it alone to any static host.

## Sections

| Section | Anchor | What it does |
|---|---|---|
| Runway | `#acasa` | Opening screen and six cakes. Scroll, or use the arrows. |
| Colecții și prețuri | `#colectii` | Clasic, Entremet and Bento as panels that stack over each other. |
| Arome | `#arome` | Ten flavours. The new cross-section opens as a spotlight from where you clicked. |
| Candy bar | `#candy` | Sweets with weight. Drag, throw, or press "Răstoarnă masa". |
| Din culise | none | Photo rail that leans with the speed of your swipe. |
| Irina | none | Who makes the cakes. |
| Cursuri | `#cursuri` | Masterclass, with the cake names sliding against each other. |
| Comandă | `#comanda` | Order form with a live estimate. |

## Look

Each stop on the runway has a background and a text colour, set in `data-bg` and `data-ink` in `index.html`.

| Stop | Background | Text |
|---|---|---|
| Opening | `#ffb1c3` | `#7d0a18` |
| Funda | `#ff6234` | `#4d0820` |
| Albastru | `#8fc8ec` | `#0a2745` |
| Iepuraș | `#c71f45` | `#ffffff` |
| Ciocolată | `#f3b72f` | `#431b0c` |
| Petale | `#0c5847` | `#e2f6e4` |
| Coroana | `#cbb9f3` | `#6d0a1b` |

Type: Unbounded for titles, Onest for text.

## Files

- `index.html`: all the text, the runway stops and the candy.
- `style.css`: this design only. Breakpoints at 1080 and 820 px.
- `app.js`: the runway, flavours, panels and photo rail.
- `base.css`: buttons, form, header and footer (shared).
- `miscare.js`: springs, scroll progress, rails and throwing (shared).
- `comanda.js`: prices, flavours and the order form (shared).
- `img/`: `c-*` are cakes cut out of their background, `b-*` the same cakes out of focus, `r-*` their reflections in the floor, `p-*` the candy bar, `strat-*` the cross-sections.
- `fonts/`: Unbounded, Onest and their licence.

`base.css`, `miscare.js` and `comanda.js` are identical in designs 2, 3 and 4. If you change one, copy it to the other two folders.

## How the runway works

`.podium` is a tall section with a stage that stays in place. The height is `--n` × 115vh, where `--n` is the number of stops. The scroll position chooses the stop, and `app.js` sets the size, position and sway of each cake from it. Movement goes through a spring, so it stays smooth with a mouse wheel.

The blur of far and passing cakes and the floor reflection are ready-made images, so the browser only fades and moves them. `--c` on each `.tort` is the height of the middle of the cake board, from 0 (top of the photo) to 1 (bottom). The reflection and shadow are placed from it.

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

Change them in `comanda.js` (`TYPES` and `BENTO`). Prices written in the text are in `index.html`.

## Common changes

- **Add a cake to the runway:** in `index.html` copy one `.look` and one `.tort`, set the colours, `data-look` and `--c`, and raise `--n` by one. The photo must be cut out, with a transparent background. Add a blurred copy as `b-<name>.webp` (8% empty margin on each side) and an upside-down, blurred and faded copy as `r-<name>.webp`.
- **Flavour:** edit `FL` in `comanda.js`, add the option in `index.html`, and add `img/strat-<key>.jpg`.
- **Candy:** add an image to `#cutie` in `index.html`. `data-r` is how round it is for collisions; the default is 0.8.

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

The form sends nothing and stores nothing. It works out an estimate and writes a message in Romanian. The visitor copies it to Instagram or reads it out on the phone. If the browser blocks copying, the text is selected instead. "Vreau ceva asemănător" adds the name of the cake to the message.

## Accessibility

- With reduced motion switched on, every cake gets its own still page, without flashes or walking. The candy lies on the table.
- Animation stops when its section is off screen.
- Cakes can be reached with the arrow buttons as well as by scrolling.
