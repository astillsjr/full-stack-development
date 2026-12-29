function steamrollArray(arr) {
  const stack = [...arr]
  const flatArr = [];

  while (stack.length > 0) {
    const current = stack.shift();
    
    if (Array.isArray(current)) {
      stack.unshift(...current);
    } else {
      flatArr.push(current);
    }
  }

  return flatArr;
}