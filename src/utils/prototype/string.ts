String.prototype.toNumberString = function (min = 0, max = 4) {
  const num = Number(this || 0);
  if (isNaN(num)) {
    return this.toString();
  }
  return num.toLocaleString(undefined, {
    minimumFractionDigits: min,
    maximumFractionDigits: max,
  });
};
