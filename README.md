Final submission of the project following presentation

# DAEMON LIFE Memory
memory game for CSC 2900 Web Programming II. DAEMON LIFE themed, cards and faces come from my TCG.

## how to play
match the card with the corresponding character.

- 12 cards start face down. 6 characters: daemon, ada, red, blue, green, purple
- click a card to flip it, then click a second one
- a pair = a characters TCG card + that same characters face
- match? both stay up and cant be clicked anymore
- miss? both flip back after a sec
- every pair you flip = 1 move. find all 6 pairs to win, fewer moves is better
- New Game reshuffles and starts over

## whats in here
- `index.html` - the page
- `css/style.css` - the look, grid, card flip
- `css/fonts.css` - VT323 font
- `data/cards.json` - the 12 cards, name + picture for each
- `js/main.js` - starts it. loads cards.json, draws the logo, hooks up New Game
- `js/board.js` - the game. shuffle, deal, flip, check for a match, moves, win
- `js/logo.js` - draws the title on the canvas
- `img/` - 6 TCG cards, 6 faces, the card back

## what it uses
- functions, loops, conditionals, objects - board.js
- page changes on clicks and a timer - cards flip, move counter, win message
- promises - fetch with .then / .catch in main.js
- strict mode - every js file
- modules - main.js imports from board.js and logo.js
- canvas - the title is drawn on a canvas, moved and tilted with translate + rotate in logo.js

## references
sources the game was built from.

Anthropic. (2026). *Claude* (Opus 5.5 and Fable 5.2) [Large language model]. https://claude.ai

Code Sketch. (n.d.). *Memory game in vanilla JavaScript* [Video]. YouTube. https://www.youtube.com/watch?v=eMhiMsEC9Uk

Hull, P. (2011). *VT323* [Font]. Google Fonts. https://fonts.google.com/specimen/VT323

Knuth, D. E. (1997). *The art of computer programming: Vol. 2. Seminumerical algorithms* (3rd ed.). Addison-Wesley.

Motz Creations LLC. (2026). *DAEMON LIFE TCG card art, character faces, and brand colors* [Artwork]. https://daemonlife.com

Nagy, A. (n.d.). *Creating a memory card game with HTML, CSS, and JavaScript*. DEV Community. https://dev.to/javascriptacademy/creating-a-memory-card-game-with-html-css-and-javascript-57g1

The Coding Train. (n.d.). *1.1: fetch() - Working with data & APIs in JavaScript* [Video]. YouTube. https://www.youtube.com/watch?v=tc8DU14qX6I

W3Schools. (n.d.). *HTML canvas rotate() method*. https://www.w3schools.com/tags/canvas_rotate.asp

W3Schools. (n.d.). *How TO - Flip card*. https://www.w3schools.com/howto/howto_css_flip_card.asp

W3Schools. (n.d.). *JavaScript modules*. https://www.w3schools.com/js/js_modules.asp

zyBooks. (2026). *CSC 2900 Web Programming II* [Interactive textbook]. Wiley.
