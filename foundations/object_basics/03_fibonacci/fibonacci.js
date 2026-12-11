const fibonacci = function (num) {
  if (!isValidNumber(num)) return "OOPS";

  const sequence = [1];

  for (let i = 1; i < num; i++) {
    sequence[i] = sequence[i - 1] + (sequence[i - 2] || 0);
  }

  return sequence[num - 1];

  // makes sures the number is a negative integar
  function isValidNumber(num) {
    return num <= 0 || !Number.isInteger(num) || Number.isNaN(num)
      ? false
      : true;
  }
};

// Do not edit below this line
module.exports = fibonacci;
