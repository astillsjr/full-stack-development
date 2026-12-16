function findElement(elements, truthTest) {
  for (const candidate of elements) {
    if (truthTest(candidate)) {
      return candidate;
    }
  }

  return undefined;
}