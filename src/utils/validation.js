export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
}

export function validateRegistration({ fullName, email, password, confirmPassword }) {
  const errors = {}
  if (!fullName.trim()) errors.fullName = 'validation.fullName'
  if (!isValidEmail(email)) errors.email = 'validation.email'
  if (password.length < 6) errors.password = 'validation.password'
  if (password !== confirmPassword) errors.confirmPassword = 'validation.mismatch'
  return errors
}

export function validateLogin({ email, password }) {
  const errors = {}
  if (!email.trim()) errors.email = 'validation.emailRequired'
  else if (!isValidEmail(email)) errors.email = 'validation.email'
  if (!password) errors.password = 'validation.passwordRequired'
  return errors
}

export function validateCheckout({ fullName, email, phone, address }) {
  const errors = {}
  if (!fullName.trim()) errors.fullName = 'validation.fullName'
  if (!isValidEmail(email)) errors.email = 'validation.email'
  if (!phone.trim()) errors.phone = 'validation.phone'
  if (!address.trim()) errors.address = 'validation.address'
  return errors
}
