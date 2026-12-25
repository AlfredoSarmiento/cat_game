# Do Not Open This Hatch

Open the ship's hatch. There's a photo of a crew member. Poke the photo, sound the alarm, and a link torpedo comes flying in. Click the link, or seal the hatch and try the next one.

## Play

Double-click `index.html` to open it in your browser. Nothing to install.

## Add your own crew and links

1. Copy your picture into the `crew` folder. PNG, JPG, GIF, WebP and SVG all work.
2. Open `crew/crew.js` and copy one of the blocks, then change the words:

   ```js
   {
     photo: "my-sailor.png",
     sign: "Admiral's bath. Knock first.",
     name: "Admiral Quack",
     says: "Forty years at sea. Mostly in a tub.",
     link: "Words on the torpedo",
     url: "https://example.com",
   },
   ```

3. Refresh the page.

Each block is one door, shown in order. Add or remove as many as you like. A door whose photo can't be found is skipped.

## Files

| File | What it does |
|---|---|
| `index.html` | The page |
| `style.css` | Colors, layout and animations |
| `game.js` | How the door, photo and link behave |
| `crew/crew.js` | Your doors: photos, jokes and links. The one file you edit. |
| `crew/*.svg` | The crew |
| `cats/*.png` | Cat photos from the old version. Not used right now. |
