function confirmEnding(str, target) {
  if (target.length > str.length) {
    return false;
  }

  return str.slice(str.length - target.length) === target;
}