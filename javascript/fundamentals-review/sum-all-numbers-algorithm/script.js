function sumAll(bounds) {
  const lowerBound = Math.min(bounds[0], bounds[1]);
  const upperBound = Math.max(bounds[0], bounds[1]);

  let sum = 0;
  for (let i = lowerBound; i <= upperBound; i++) {
    sum += i;
  }

  return sum;
}