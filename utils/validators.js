export const isEmpty = (value) => !value || !value.trim();

export const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

export const isValidPassword = (password) => password.length >= 6;

// Retourne une clé d'erreur, ou null si tout est valide
export const validateAuth = (email, password, confirm) => {
  if (isEmpty(email) || isEmpty(password)) return 'errEmpty';
  if (!isValidEmail(email)) return 'errEmail';
  if (!isValidPassword(password)) return 'errPassword';
  if (confirm !== undefined && password !== confirm) return 'errConfirm';
  return null;
};
