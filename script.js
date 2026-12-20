// ============================================================
//  Random Challenge — Adult Edition 🔞
//  Works with the same HTML IDs: #challenge, #count, #newBtn
// ============================================================

const challengeEl = document.getElementById("challenge");
const countEl = document.getElementById("count");
const btn = document.getElementById("newBtn");

const STORAGE_KEY = "rc-adult-count";
const AGE_KEY = "rc-adult-age-ok";
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------- 18+ check (asked once per browser) ----------
if (localStorage.getItem(AGE_KEY) !== "yes") {
  const ok = window.confirm("🔞 Adult Edition\n\nThis game is for players aged 18+. Are you 18 or older?");
  if (ok) {
    localStorage.setItem(AGE_KEY, "yes");
  } else {
    challengeEl.textContent = "Sorry, this edition is for adults only. Come back when you're 18! 👋";
    btn.disabled = true;
    btn.style.opacity = "0.5";
    btn.style.cursor = "not-allowed";
  }
}

// ---------- Counter survives a page refresh ----------
let count = Number(localStorage.getItem(STORAGE_KEY)) || 0;
countEl.textContent = count;

// ---------- Shuffle bag: every challenge once before any repeats ----------
let bag = [];
let last = -1;

function refillBag() {
  bag = challenges.map((_, i) => i);
  // Fisher–Yates shuffle
  for (let i = bag.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [bag[i], bag[j]] = [bag[j], bag[i]];
  }
  // don't start the new round with the one we just showed
  if (bag.length > 1 && bag[bag.length - 1] === last) {
    [bag[0], bag[bag.length - 1]] = [bag[bag.length - 1], bag[0]];
  }
}

function nextIndex() {
  if (bag.length === 0) refillBag();
  return bag.pop();
}

// ---------- Show a new challenge with a little flip ----------
function newChallenge() {
  if (btn.disabled) return;

  const index = nextIndex();
  last = index;

  const show = () => {
    challengeEl.textContent = challenges[index];
  };

  if (reduceMotion || !challengeEl.animate) {
    show();
  } else {
    challengeEl
      .animate(
        [
          { opacity: 1, transform: "rotateX(0deg)" },
          { opacity: 0, transform: "rotateX(90deg)" },
        ],
        { duration: 180, easing: "ease-in" }
      )
      .finished.then(() => {
        show();
        challengeEl.animate(
          [
            { opacity: 0, transform: "rotateX(-90deg)" },
            { opacity: 1, transform: "rotateX(0deg)" },
          ],
          { duration: 260, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
        );
      });
  }

  count++;
  countEl.textContent = count;
  localStorage.setItem(STORAGE_KEY, count);

  // little "pop" on the counter
  if (!reduceMotion && countEl.animate) {
    countEl.animate(
      [{ transform: "scale(1)" }, { transform: "scale(1.4)" }, { transform: "scale(1)" }],
      { duration: 300 }
    );
  }
}

btn.addEventListener("click", newChallenge);

// ---------- Keyboard shortcut: press N for a new challenge ----------
document.addEventListener("keydown", (e) => {
  if (e.key.toLowerCase() === "n" && !e.ctrlKey && !e.metaKey && !e.altKey) {
    newChallenge();
  }
});
