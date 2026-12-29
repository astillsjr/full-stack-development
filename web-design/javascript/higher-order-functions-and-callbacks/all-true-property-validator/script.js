function truthCheck(collection, property) {
  return collection.every((object) => Boolean(object[property]));
}