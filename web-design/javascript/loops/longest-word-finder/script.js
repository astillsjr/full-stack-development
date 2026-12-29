function findLongestWordLength(sentence) {
  if (sentence.trim() === "") {
    return 0;
  }

  let longestLength = 0;

  for (const word of sentence.trim().split(" ")) {
    longestLength = Math.max(longestLength, word.length);
  }

  return longestLength;
}