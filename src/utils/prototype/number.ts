Number.prototype.toNumberString = function (min = 0, max = 4) {
  const num = Number(this || 0);
  return num.toLocaleString(undefined, {
    minimumFractionDigits: min,
    maximumFractionDigits: max,
  });
};
