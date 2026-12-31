# 4. Felia (the slice)

![Opening screen](../preview/4-felia.jpg)

A 3D cake that you spin, cut and make your own. You choose the filling, size, cream and decorations, and the cake and its price change with every choice. The cut faces use the studio's real cross-section photos. The cream, piping and cherries are modelled in code, with soft studio light. The camera leans a little towards the pointer.

## Run it

No build and no install. From the repository root:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000/4-felia/. The folder has everything the page needs, so you can also upload it alone to any static host.

Use a server, as above. Opened as a file, the browser blocks the photos on the 3D cake.

## Sections

| Section | Anchor | What it does |
|---|---|---|
| Cake builder | `#acasa` | Five steps beside the 3D cake: cut, filling, size, cream and decor, price. |
| Torturi | `#adevarat` | Photo rail of real cakes. |
| Bento și entremet | `#mici` | A stack of photos you flick away, with prices. |
| Entremet | none | The three entremet cakes. |
| Irina | none | Who makes the cakes. |
| Cursuri | `#cursuri` | The masterclass cakes slide in and stack up as layers. |

The order is the last step of the builder, so there is no separate form.

## What can be chosen

- **Filling:** the ten flavours listed below.
- **Size:** 1 to 6 kg, in steps of 0.5. From 4 kg the cake gets another tier.
- **Cream:** Roz, Alb, Zmeură, Fistic, Albastru, Ciocolată.
- **Decor:** Cireșe, Zmeură, Afine, Perle aurii, Lumânări. Several can be on at once.

Cream and decor do not change the price. The page says that the final sum is confirmed by phone.

## Look

The background changes with each step: `#b8e2c8`, `#ffc2b0`, `#a9d3f2`, `#f7cf6b`, then `#b8e2c8` again. Text is `#12352a`. The list is `BG` in `app.js`.

Type: Gabarito for titles, Onest for text.

## Files

- `index.html`: all the text and the choices.
- `style.css`: this design only. Breakpoints at 1080 and 820 px.
- `app.js`: builder steps, camera stops, price and message, photo rail and photo stack.
- `src/tort3d.js`: source of the 3D cake. `src/index.js` is the entry point.
- `lib/tort3d.js`: the built file that the page loads, with three.js inside. Do not edit it by hand.
- `base.css`: buttons, form, header and footer (shared).
- `miscare.js`: springs, scroll progress and rails (shared).
- `comanda.js`: flavours, bento sizes and number formats (shared).
- `img/`: `strat-*` are the photos on the cut faces, `m-*` the small flavour buttons, `tort-poster*` the still picture shown while the 3D loads.
- `fonts/`: Gabarito, Onest and their licences.

`base.css`, `miscare.js` and `comanda.js` are identical in designs 2, 3 and 4. If you change one, copy it to the other two folders.

## Rebuild the 3D cake

Only needed after a change in `src/`. Run from the repository root:

```sh
npm install --no-save three@0.180.0 esbuild@0.28.2
npx esbuild 4-felia/src/index.js --bundle --minify --format=iife \
  --outfile=4-felia/lib/tort3d.js --legal-comments=linked
```

If the opening view changes, take new pictures of the uncut cake for `tort-poster.webp` and `tort-poster-m.webp` too, or the cake will jump when the 3D appears.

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

The builder uses 750 lei/kg, written as `st.kg*750` in `app.js`. The bento and entremet prices are text in `index.html`.

## Common changes

- **Flavour:** edit `FL` in `comanda.js`, add the option in `index.html`, and add `img/strat-<key>.jpg` and `img/m-<key>.jpg`.
- **Cream colour:** `CREAM` in `src/tort3d.js` (then rebuild) and the option in `index.html`.
- **Camera:** the five stops are in the `V` function in `app.js`.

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

## Order message

The last step sends nothing and stores nothing. It writes a message in Romanian with every choice and the date. The visitor copies it to Instagram or reads it out on the phone. If the browser blocks copying, the text is selected instead.

## Accessibility and loading

- The 3D loads after the page, over a still picture. Without WebGL the picture stays and the choices and price still work.
- The cake turns with the left and right arrow keys. All choices are real form controls.
- With reduced motion switched on, the camera and the cake jump straight to each position.
