const regexp = {
  isPhone: /^1[3-9]\d{9}$/,
  isPassword: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z0-9]{6,20}$/,
};

export default regexp;
