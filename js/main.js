// main.js - starts everything. loads the cards, draws the logo, hooks up New Game
'use strict';
import { drawLogo } from './logo.js';
import { startGame } from './board.js';

drawLogo(document.getElementById('logo'));

// cards live in data/cards.json. fetch hands back a promise.
// .then runs when the file comes back, .catch runs if anything along the way fails
fetch('data/cards.json')
  // 1. the server answered. make sure it really sent the file, then read it
  .then((response) => {
    // server answered but not with the file (like a 404)? count that as a fail too
    if (!response.ok) {
      throw new Error(`cards.json came back ${response.status}`);
    }
    // turn the text into a real array. this is a promise too, next .then gets the result
    return response.json();
  })
  // 2. got the cards (an array of card objects). hook up New Game, deal the first game
  .then((cards) => {
    // New Game button. modules arent global so onclick in the html cant see it,
    // hooked it up here instead
    document.getElementById('new-game').addEventListener('click', () => startGame(cards));

    // first deal when the page loads
    startGame(cards);
  })
  // anything above failed? end up here
  .catch((error) => {
    // couldnt load the cards. say so on the page instead of leaving an empty board
    const winEl = document.getElementById('win');
    winEl.textContent = 'Could not load the cards. Run this from a server (Live Server).';
    winEl.hidden = false;
    console.error(error);
  });
