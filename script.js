const bodyEl = document.querySelector("body");
const toggleBtn = document.querySelector(".toggle-theme");

toggleBtn.addEventListener("click", () => {
  if (bodyEl.classList.contains("dark-mode")) {
    bodyEl.classList.remove("dark-mode");
  } else {
    bodyEl.classList.add("dark-mode");
  }
});
const allCards = document.querySelectorAll(".ext-container");
const allBtn = document.querySelector(".all");
const activeBtn = document.querySelector(".act");
const inActiveBtn = document.querySelector(".inact");

function handleActive() {
  allCards.forEach((card) => {
    const cardInput = card.querySelector("input");
    if (cardInput.checked) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}
function handleInActive() {
  allCards.forEach((card) => {
    const cardInput = card.querySelector("input");
    if (!cardInput.checked) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}
function showAll() {
  allCards.forEach((card) => {
    card.style.display = "block";
  });
}
activeBtn.addEventListener("click", handleActive);
inActiveBtn.addEventListener("click", handleInActive);
allBtn.addEventListener("click", showAll);

allCards.forEach((card) => {
  const removeBtn = card.querySelector(".rem");

  removeBtn.addEventListener("click", () => {
    card.remove();
  });
});
