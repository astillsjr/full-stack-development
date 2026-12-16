function pyramid(patternChar, rows, shouldFaceDown) {
  const pyramid = ["\n"];

  for (let i = 1; i <= rows; i++) {
    pyramid.push(" ".repeat(rows - i) + patternChar.repeat(2 * i - 1) + "\n")
  }

  if (shouldFaceDown) {
    let l = 1, r = pyramid.length - 1;
    while (l < r) {
      [pyramid[l++], pyramid[r--]] = [pyramid[r], pyramid[l]];
    }
  }

  return pyramid.join("");
}