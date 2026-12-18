function dropElements(elements, testFunction) {
  for (let i = 0; i < elements.length; i++) {
    if (testFunction(elements[i])) {
      return elements.slice(i);
    }
  }

  return [];
}