function pairElement(strand) {
  const helix = [];

  for (const base of strand) {
    switch (base) {
      case "A":
        helix.push(["A", "T"]);
        continue;
      case "T":
        helix.push(["T", "A"]);
        continue;
      case "C":
        helix.push(["C", "G"]);
        continue;
      case "G":
        helix.push(["G", "C"]);
        continue;
    }
  }

  return helix;
}