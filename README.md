# Do Not Open This Door

Open the door. There's a photo of a cat. Poke the photo and the cat coughs up a link. Click the link, or slam the door and try the next one.

## Play

Double-click `index.html` to open it in your browser. Nothing to install.

## Add your own cats and links

1. Copy your picture into the `cats` folder. PNG, JPG, GIF, WebP and SVG all work.
2. Open `cats/cats.js` and copy one of the blocks, then change the words:

   ```js
   {
     photo: "my-cat.png",
     sign: "Definitely no cat in here",
     name: "Gerald",
     says: "Gerald was never here. You saw nothing.",
     link: "Words on the link",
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
| `cats/cats.js` | Your doors: photos, jokes and links. The one file you edit. |
| `cats/*.png` | The cats |
