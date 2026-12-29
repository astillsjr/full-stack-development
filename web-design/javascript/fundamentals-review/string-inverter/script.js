function reverseString(str) {
  const chars = str.split("");
  let l = 0, r = chars.length - 1;

  while (l < r) {
    [chars[l++], chars[r--]] = [chars[r], chars[l]];
  } 

  return chars.join("");
}