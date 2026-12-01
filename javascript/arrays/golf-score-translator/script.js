const names = ["Hole-in-one!", "Eagle", "Birdie", "Par", "Bogey", "Double Bogey", "Go Home!"];

function golfScore(par, strokes) {
  if (strokes === 1) return names[0];
  return names[Math.min(Math.max(-2, strokes - par), 3) + 3];
}