function gcd(a, b) {
  while (b !== 0) {
    const temp = b;
    b = a % b;
    a = temp;
  }
  return a;
}

function lcm(a, b) {
  return (a * b) / gcd(a, b);
}

function smallestCommons(bounds) {
  const lowerBound = Math.min(bounds[0], bounds[1]);
  const upperBound = Math.max(bounds[0], bounds[1]);
  let scm = 1;

  for (let i = lowerBound; i <= upperBound; i++) {
    scm = lcm(scm, i);
  }

  return scm;
}