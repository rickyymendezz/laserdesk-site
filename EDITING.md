# Editing the Laser Desk website

This repo is the live website. Anything you save to the `main` branch shows on the site about a minute later.

| File | What's in it |
|---|---|
| `content.js` | **All the words and links.** Headline, features, setup steps, footer, Download link. |
| `style.css` | **Colors and fonts**, in a labeled block at the very top. |
| `index.html` | The page layout and the artwork (eclipse, star, desk, iPad). You rarely need to touch it. |

## The quick way: edit on GitHub.com

1. Open `content.js` (or `style.css`) in this repo on GitHub.com.
2. Click the pencil icon (Edit this file).
3. Change the text, then click **Commit changes**.
4. Wait about a minute and refresh the website.

## Change words

In `content.js`, change the text between the quote marks. `**bold**` makes words bold, and `` `backticks` `` show a file path. To add a feature or a setup step, copy one whole line from `{` to `},` and paste it under itself. Keep the commas.

If the page goes blank after an edit, a quote mark or comma is missing on the line you changed.

## Change colors

In `style.css`, change the hex codes in the block at the top. `#000000` is black and `#ffffff` is white. Setting `--grid-size` to `0px` hides the background grid.

## Try changes before they go live

Clone this repo with GitHub Desktop, double-click `index.html` to open it in your browser, edit in Notepad, and press F5 to see the change. Push when you're happy.

## Logo files

- `logo.svg`: the Laser Desk mark (a glowing eclipse), white. Made for dark backgrounds.
- `favicon.svg`: the browser tab icon.

The logo in the top bar and footer is drawn inside `index.html`.
