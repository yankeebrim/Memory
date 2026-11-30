// board.js - the actual game. shuffle, deal, flip, check for a match, count moves, win
'use strict';

// stuff from the page
const boardEl = document.getElementById('board');
const movesEl = document.getElementById('moves');
const winEl = document.getElementById('win');

// the two cards flipped this turn
let firstCard = null;
let secondCard = null;

// true while two cards are up and getting checked. no clicking during that
let lockBoard = false;

// moves = one per pair flipped. matches = pairs found so far
let moves = 0;
let matches = 0;
let totalPairs = 0;

// id of the timer that flips a miss back, so New Game can cancel it
let flipBackId = null;

// mix up the cards. fisher-yates: walk back from the last card,
// swap each one with a random card at or before it.
// works on a copy so the list from cards.json stays the way it was
function shuffleCards(list) {
  const cards = [...list];
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = cards[i];
    cards[i] = cards[j];
    cards[j] = temp;
  }
  return cards;
}

// ============================================================
// OBJECTS (rubric: maps and/or objects)
// every card is an object. they come from data/cards.json, like:
//   { "name": "daemon", "image": "img/card-daemon.webp" }
// cards = an array of 12 of those objects.
// card.name and card.image below are reading that objects properties
// ============================================================

// ============================================================
// FROM THE DAEMON LIFE SITE / TCG (my own art, see README)
// img/card-*.webp = the real cards from the DAEMON LIFE TCG
// img/face-*.webp = the character faces from daemonlife.com
// same 6 characters as the site: daemon, ada, red, blue, green, purple
// ============================================================

// build the board. one card on the page per item in the list
function generateCards(cards) {
  // one pass per card object. build its button and put it on the board
  for (const card of cards) {
    const cardEl = document.createElement('button');
    cardEl.classList.add('card');

    // data-name is how i tell who matches who
    cardEl.setAttribute('data-name', card.name);

    // both sides of the card. front has the picture, back gets the card back from css
    cardEl.innerHTML = `
      <span class="card-inner">
        <span class="front"><img src="${card.image}" alt="${card.name}"></span>
        <span class="back"></span>
      </span>`;

    // click, flip
    cardEl.addEventListener('click', flipCard);
    boardEl.appendChild(cardEl);
  }
}

// New Game runs this, and main.js runs it once on page load.
// kill a flip back thats still waiting, reset everything, shuffle, deal again
export function startGame(cardList) {
  clearTimeout(flipBackId);
  resetTurn();
  moves = 0;
  matches = 0;
  totalPairs = cardList.length / 2;
  movesEl.textContent = moves;
  winEl.hidden = true;
  boardEl.innerHTML = '';
  generateCards(shuffleCards(cardList));
}

// runs when a card gets clicked. "this" = the card that got clicked
function flipCard() {
  // board locked? two cards are still getting checked, ignore it
  if (lockBoard) return;

  // same card clicked twice? ignore it, it cant match itself
  if (this === firstCard) return;

  // flip it face up
  this.classList.add('flipped');

  // nothing waiting yet? then this is card one. hold onto it and stop here
  if (!firstCard) {
    firstCard = this;
    return;
  }

  // made it here = this is card two. lock the board, count the move, check them
  secondCard = this;
  lockBoard = true;
  moves++;
  movesEl.textContent = moves;
  checkForMatch();
}

// check the two flipped cards
function checkForMatch() {
  // same name on both cards? thats a pair, keep them up
  if (firstCard.dataset.name === secondCard.dataset.name) {
    keepMatch();
  // names dont match? its a miss, flip them back
  } else {
    flipBack();
  }
}

// match. keep them face up and turn them off so they cant be clicked again
function keepMatch() {
  firstCard.disabled = true;
  secondCard.disabled = true;
  firstCard.classList.add('matched');
  secondCard.classList.add('matched');
  matches++;
  resetTurn();

  // all pairs found = game over
  if (matches === totalPairs) {
    winEl.textContent = `You found all ${totalPairs} pairs in ${moves} moves.`;
    winEl.hidden = false;
  }
}

// miss. pause a second so you can see both, then flip em back
function flipBack() {
  // timer. one second from now this runs: both cards face down, turn cleared
  flipBackId = setTimeout(() => {
    firstCard.classList.remove('flipped');
    secondCard.classList.remove('flipped');
    resetTurn();
  }, 1000);
}

// clear the turn and unlock the board
function resetTurn() {
  firstCard = null;
  secondCard = null;
  lockBoard = false;
}
