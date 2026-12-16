function titleCase(str) {
  const titleCased = str.split(" ");

  for (let i = 0; i < titleCased.length; i++) {
    const [first, ...rest] = titleCased[i].split("");
    titleCased[i] = first.toUpperCase() + rest.join("").toLowerCase();
  }

  return titleCased.join(" ");
}