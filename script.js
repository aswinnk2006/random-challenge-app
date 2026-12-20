const challengeEl = document.getElementById("challenge");
const countEl = document.getElementById("count");
const btn = document.getElementById("newBtn");

let count = 0;
let last = -1;

function newChallenge() {
  let index;
  // avoid showing the same challenge twice in a row
  do {
    index = Math.floor(Math.random() * challenges.length);
  } while (index === last && challenges.length > 1);

  last = index;
  challengeEl.textContent = challenges[index];
  count++;
  countEl.textContent = count;
}

btn.addEventListener("click", newChallenge);