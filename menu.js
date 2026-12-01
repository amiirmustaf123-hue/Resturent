const noResults = document.getElementById("no-results");
const searchInput = document.getElementById("menu-search");
const menuCards = document.querySelectorAll(".menu-card");

searchInput.addEventListener("input", function () {
  const word = searchInput.value.trim().toLowerCase();

  const matchingCards = Array.from(menuCards).filter(function (card) {
    return card.textContent.toLowerCase().includes(word);
  });

  menuCards.forEach(function (card) {
    card.style.display = matchingCards.includes(card) ? "" : "none";
  });

  noResults.hidden = matchingCards.length > 0;
});
