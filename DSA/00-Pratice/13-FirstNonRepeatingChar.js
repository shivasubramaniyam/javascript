function FirstNonRepeatingChar(s) {
  const n = s.length;
  const map = new Map();
  for (const char of s) {
    map.set(char, (map.get(char) || 0) + 1);
  }
  //   return map;
  for (const char of s)
    if (map.get(char) === 1) {
      return char;
    }
}

console.log(FirstNonRepeatingChar("swiss"));
