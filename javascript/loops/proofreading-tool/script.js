function isPalindrome(word) {
  const normalizedWord = word.toLowerCase();
  let left = 0;
  let right = normalizedWord.length - 1;

  while (left <= right) {
    if (normalizedWord[left++] != normalizedWord[right--]) return false;
  }

  return true;
}

function findPalindromeBreaks(words) {
  const breaks = [];

  for (let i = 0; i < words.length; i++) {
    if (!isPalindrome(words[i])) breaks.push(i);
  }

  return breaks;
}

function findRepeatedPhrases(words, phraseLength) {
  const phraseIdxs = {};

  for (let i = 0; i <= words.length - phraseLength; i++) {
    const phrase = words.slice(i, i + phraseLength).join(" ");
    if (!(phrase in phraseIdxs)) {
      phraseIdxs[phrase] = [];
    }
    phraseIdxs[phrase].push(i);
  }

  let repeatIdxs = [];

  for (const idxs of Object.values(phraseIdxs)) {
    if (idxs.length > 1) {
      for (const idx of idxs) {
        repeatIdxs.push(idx);
      }
    }
  }

  return repeatIdxs;
}

function analyzeTexts(texts, phraseLength) {
  const analysis = [];

  for (const text of texts) {
    analysis.push({
      repeatedPhrases: findRepeatedPhrases(text, phraseLength),
      palindromeBreaks: findPalindromeBreaks(text)
    });
  }

  return analysis;
}