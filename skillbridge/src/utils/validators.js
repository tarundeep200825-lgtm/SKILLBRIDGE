// Small validation helpers. Every validate function returns an object
// like { email: 'Email is required' }. An empty object means "all good".

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateEmail(email) {
  if (!email.trim()) return 'Email is required'
  if (!EMAIL_PATTERN.test(email)) return 'Enter a valid email address'
  return ''
}

export function validatePassword(password) {
  if (!password) return 'Password is required'
  if (password.length < 6) return 'Password must be at least 6 characters'
  if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) {
    return 'Password needs at least one letter and one number'
  }
  return ''
}

// Removes empty messages so the result only holds real errors
function clean(errors) {
  const result = {}
  Object.keys(errors).forEach((key) => {
    if (errors[key]) result[key] = errors[key]
  })
  return result
}

export function validateLogin(form) {
  return clean({
    email: validateEmail(form.email),
    password: form.password ? '' : 'Password is required'
  })
}

export function validateRegister(form) {
  return clean({
    name: form.name.trim().length < 3 ? 'Name must be at least 3 characters' : '',
    rollNumber: /^[A-Za-z0-9]{6,12}$/.test(form.rollNumber.trim())
      ? ''
      : 'Roll number must be 6-12 letters/digits',
    email: validateEmail(form.email),
    password: validatePassword(form.password),
    confirmPassword:
      form.confirmPassword !== form.password ? 'Passwords do not match' : ''
  })
}

export function validateForgot(form) {
  return clean({ email: validateEmail(form.email) })
}

export function validateSkill(form) {
  return clean({
    name:
      form.name.trim().length < 2
        ? 'Skill name must be at least 2 characters'
        : form.name.trim().length > 40
        ? 'Skill name is too long (max 40)'
        : '',
    level: form.level ? '' : 'Choose a level',
    category: form.category ? '' : 'Choose a skill type'
  })
}

export function validateProfile(form) {
  const semester = Number(form.semester)
  return clean({
    name: form.name.trim().length < 3 ? 'Name must be at least 3 characters' : '',
    branch: form.branch.trim() ? '' : 'Branch is required',
    semester:
      Number.isInteger(semester) && semester >= 1 && semester <= 8
        ? ''
        : 'Semester must be between 1 and 8',
    aboutMe: form.aboutMe.length > 200 ? 'Keep it under 200 characters' : ''
  })
}

export function validateExchangeRequest(form) {
  return clean({
    offer: form.offer ? '' : 'Choose a skill you will teach in return',
    message:
      form.message.trim().length < 10
        ? 'Write at least 10 characters so they know what you need'
        : ''
  })
}

export function validateReview(form) {
  return clean({
    text:
      form.text.trim().length < 5 ? 'Review must be at least 5 characters' : ''
  })
}

export function validateResetPassword(form) {
  return clean({
    password: validatePassword(form.password),
    confirmPassword: form.confirmPassword !== form.password ? 'Passwords do not match' : ''
  })
}
