function destroyer(arr, ...targets) {
  return arr.filter(item => !targets.includes(item));
}