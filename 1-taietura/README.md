# 1. Tăietura (the cut)

![Opening screen](../preview/1-taietura.jpg)

The page is cut open like a cake. The first screen is one large photo with a knife line down the middle. As you scroll, the two halves part and the next section shows between them.

This is the calmest of the four designs: one typeface, wine and marble colours, large photos, straight edges.

## Run it

No build and no install. From the repository root:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000/1-taietura/. The folder has everything the page needs, so you can also upload it alone to any static host.

## Sections

| Section | Anchor | What it does |
|---|---|---|
| Opening | `#acasa` | The cut. The halves separate with the scroll and close again when you scroll back. |
| Entremet | `#entremet` | The Mango and Black Forest cakes in cross-section. "Alege" fills in the order form. |
| Torturi clasice | `#arome` | Ten flavours. Choosing one shows its cross-section. |
| Bento | `#bento` | Small or large, with the price, and the four entremet shapes. |
| Personalizate | `#galerie` | Photo rail of custom cakes, with arrows, swipe and arrow keys. |
| Irina | `#irina` | Who makes the cakes. |
| Cursuri | `#cursuri` | The three day masterclass. |
| Comandă | `#comanda` | Order form with a live estimate. |

## Look

| Token | Value | Used for |
|---|---|---|
| `--wine` | `#5b1f24` | Main colour, opening and order form |
| `--wine-deep` | `#401317` | Price side, footer |
| `--velvet` | `#c4232f` | Accent |
| `--marble` | `#e9e6e8` | Light sections |
| `--ink` | `#151515` | Text |
| `--soft` | `#6a6568` | Secondary text |
| `--cut` | `cubic-bezier(.7,0,.15,1)` | Easing of the cut |

Type: Jost for everything. The tokens are at the top of `style.css`.

## Files

- `index.html`: all the text.
- `style.css`: layout, colours and motion. Breakpoints at 1080 and 820 px.
- `app.js`: the cut, header, flavours, bento, gallery and order form.
- `img/`: `miez-red*` are the layers on the two cut faces, `strat-*` are the cross-sections, `g-*` the gallery.
- `fonts/`: Jost and its licence.

This design does not use the shared files of designs 2 to 4.

## How the cut works

`app.js` makes a second copy of the opening screen and hides it from screen readers. Each copy is clipped to one side of the line. The scroll position is written to `--p`, from 0 (closed) to 1 (open), and the CSS moves the halves from it. The value goes through a spring, so mouse wheel steps become one movement. Each half carries a strip (`.miez`) with a real photo of the layers and a shadow, which widens as the halves part. The crumbs are placed from the same value. The length of the scene is the height of `.cut` in `style.css`: 230vh on desktop, 200vh on phones.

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

Change them in `app.js`: `TYPES` for prices per kilo, `BENTO` for sizes, `FORMS` for the entremet shapes. Prices written in the text are in `index.html`.

## Common changes

- **Flavour:** edit `FL` in `app.js` and add `img/strat-<key>.jpg`.
- **Gallery photo:** edit `PICS` in `app.js` and add `img/g-<key>.jpg`.
- **Phone number, address, social links:** `index.html`.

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

The form sends nothing and stores nothing. It works out an estimate and writes a message in Romanian. The visitor copies it to Instagram or reads it out on the phone. If the browser blocks copying, the text is selected instead.

## Accessibility

- With reduced motion switched on there is no cut. The page opens as a normal page.
- Flavours and options are real radio buttons, so they work with the keyboard. Escape closes the phone menu.
