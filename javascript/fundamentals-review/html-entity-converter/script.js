function convertHTML(str) {
  const chars = str.split("");
  
  for (let i = 0; i < chars.length; i++) {
    switch (chars[i]) {
      case "&":
        chars[i] = "&amp;";
        continue;
      case "<":
        chars[i] = "&lt;";
        continue;
      case ">":
        chars[i] = "&gt;";
        continue;
      case '"':
        chars[i] = "&quot;";
        continue;
      case "'":
        chars[i] = "&apos;";
        continue;
      default:
        continue;
    }
  }

  return chars.join("");
}