function sumFibs(n) {
  let oddSum = 0;
  let low = 0;
  let high = 1;

  while (high <= n) {
    oddSum += (high % 2 === 1) ? high : 0;
    [low, high] = [high, low + high];
  }

  return oddSum;
}