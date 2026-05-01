// Simple interactivity for the Game Center landing page
// Clicking a game card shows its name in an alert.

document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.game-card');
  cards.forEach(card => {
    card.addEventListener('click', () => {
      const name = card.dataset.name || 'Game';
      alert(`You clicked on ${name}`);
    });
  });
});
