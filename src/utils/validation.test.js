import { describe, expect, it } from 'vitest'
import { isValidEmail, validateCheckout, validateLogin, validateRegistration } from './validation'

describe('validation helpers', () => {
  it('accepts a normal email and rejects malformed values', () => {
    expect(isValidEmail('hello@goldencrust.com')).toBe(true)
    expect(isValidEmail('hello@')).toBe(false)
  })

  it('returns registration errors for missing and mismatched fields', () => {
    expect(validateRegistration({ fullName: '', email: 'bad', password: '123', confirmPassword: '456' })).toEqual({
      fullName: 'Full name is required.',
      email: 'Enter a valid email address.',
      password: 'Password must be at least 6 characters.',
      confirmPassword: 'Passwords do not match.',
    })
  })

  it('requires login credentials and checkout contact details', () => {
    expect(validateLogin({ email: '', password: '' })).toEqual({
      email: 'Email is required.',
      password: 'Password is required.',
    })
    expect(validateCheckout({ fullName: '', email: 'bad', phone: '', address: '' })).toEqual({
      fullName: 'Full name is required.',
      email: 'Enter a valid email address.',
      phone: 'Phone number is required.',
      address: 'Delivery address is required.',
    })
  })
})
