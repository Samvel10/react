import { describe, expect, it } from 'vitest'
import { isValidEmail, validateCheckout, validateLogin, validateRegistration } from './validation'

describe('validation helpers', () => {
  it('accepts a normal email and rejects malformed values', () => {
    expect(isValidEmail('hello@goldencrust.com')).toBe(true)
    expect(isValidEmail('hello@')).toBe(false)
  })

  it('returns registration errors for missing and mismatched fields', () => {
    expect(validateRegistration({ fullName: '', email: 'bad', password: '123', confirmPassword: '456' })).toEqual({
      fullName: 'validation.fullName',
      email: 'validation.email',
      password: 'validation.password',
      confirmPassword: 'validation.mismatch',
    })
  })

  it('requires login credentials and checkout contact details', () => {
    expect(validateLogin({ email: '', password: '' })).toEqual({
      email: 'validation.emailRequired',
      password: 'validation.passwordRequired',
    })
    expect(validateCheckout({ fullName: '', email: 'bad', phone: '', address: '' })).toEqual({
      fullName: 'validation.fullName',
      email: 'validation.email',
      phone: 'validation.phone',
      address: 'validation.address',
    })
  })
})
