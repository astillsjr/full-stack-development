function getIndexToIns(numArr, target) {
  if (numArr.length === 0) {
    return 0;
  }

  numArr.sort((a, b) => a - b);
  const insertionIdx = numArr.findIndex((num) => num >= target);

  if (insertionIdx === -1) {
    return numArr.length;
  }

  return insertionIdx;
}