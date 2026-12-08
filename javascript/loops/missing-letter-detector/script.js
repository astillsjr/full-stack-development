function fearNotLetter(letters) {
  const alphabet = "abcdefghijklmnopqrstuvwxyz";
  let idx = alphabet.indexOf(letters[0]);

  for (let i = 1; i < letters.length; i++) {
    if (alphabet.indexOf(letters[i]) !== idx + 1) {
      return alphabet[idx + 1];
    }
    idx++;
  }
  return undefined;
}