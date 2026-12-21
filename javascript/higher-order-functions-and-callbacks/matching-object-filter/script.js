function whatIsInAName(collection, source) {
  return collection.filter((object) => {
    for (const key in source) {
      if (!Object.hasOwn(object, key) || object[key] !== source[key]) {
        return false;
      }
    }
    return true;
  });
}