function bouncer(arr) {
  const truthy = [];

  for (const value of arr) {
    if (value) {
      truthy.push(value);
    }
  }

  return truthy;
}