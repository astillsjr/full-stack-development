function frankenSplice(arr1, arr2, insertionIdx) {
  const copy = arr2.slice();
  copy.splice(insertionIdx, 0, ...arr1);
  return copy;
}