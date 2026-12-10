const palindromes = function (string) {
  const filteredString = filterString(string).toLowerCase();

  const reversedString = filteredString
    .split("")
    .reverse()
    .join("")
    .toLowerCase();

  return filteredString === reversedString;

  function filterString(word) {
    return word
      .split("")
      .filter((ch) => ch !== " " && ch !== "," && ch !== "." && ch !== "!")
      .join("");
  }
};

// Do not edit below this line
module.exports = palindromes;
