document.addEventListener("DOMContentLoaded", () => {
  const gameContainer = document.getElementById("memory-game");
  const emojis = ["🍎", "🍌", "🍇", "🍓", "🍍", "🍒"];
  const cards = [...emojis, ...emojis];
  let flippedCards = [];
  let matchedCount = 0;

  cards.sort(() => 0.5 - Math.random());

  cards.forEach((emoji) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.emoji = emoji;
    card.innerText = "❓";

    card.addEventListener("click", () => {
      if (
        card.classList.contains("matched") ||
        flippedCards.includes(card) ||
        flippedCards.length >= 2
      )
        return;

      card.innerText = card.dataset.emoji;
      flippedCards.push(card);

      if (flippedCards.length === 2) {
        const [card1, card2] = flippedCards;
        if (card1.dataset.emoji === card2.dataset.emoji) {
          card1.classList.add("matched");
          card2.classList.add("matched");
          matchedCount += 1;
          if (matchedCount === emojis.length) {
            setTimeout(() => alert("🎉 Bravo ! Tu as gagné !"), 300);
          }
        } else {
          setTimeout(() => {
            card1.innerText = "❓";
            card2.innerText = "❓";
          }, 1000);
        }
        flippedCards = [];
      }
    });

    gameContainer.appendChild(card);
  });
});
