import { describe, it, expect } from 'vitest'
import {
  validateEmail, validatePassword, validateLogin, validateRegister,
  validateSkill, validateProfile, validateExchangeRequest, validateReview
} from '../utils/validators'

describe('validateEmail', () => {
  it('rejects empty and wrong emails', () => {
    expect(validateEmail('')).toBe('Email is required')
    expect(validateEmail('abc')).toBe('Enter a valid email address')
  })
  it('accepts a normal email', () => {
    expect(validateEmail('aditi@college.edu')).toBe('')
  })
})

describe('validatePassword', () => {
  it('needs 6+ characters, a letter and a number', () => {
    expect(validatePassword('ab1')).toMatch(/6 characters/)
    expect(validatePassword('abcdefg')).toMatch(/letter and one number/)
    expect(validatePassword('abc123')).toBe('')
  })
})

describe('form validators', () => {
  it('login returns errors for an empty form', () => {
    const errors = validateLogin({ email: '', password: '' })
    expect(Object.keys(errors)).toEqual(['email', 'password'])
  })

  it('register checks that the passwords match', () => {
    const errors = validateRegister({
      name: 'Aditi', rollNumber: 'CS21B045', email: 'a@b.co',
      password: 'abc123', confirmPassword: 'abc124'
    })
    expect(errors.confirmPassword).toBe('Passwords do not match')
    expect(errors.name).toBeUndefined()
  })

  it('skill needs a name of at least 2 characters', () => {
    expect(validateSkill({ name: 'A', level: 'Beginner', category: 'Design' }).name).toBeDefined()
    expect(validateSkill({ name: 'Figma', level: 'Beginner', category: 'Design' })).toEqual({})
  })

  it('profile semester must be between 1 and 8', () => {
    const base = { name: 'Aditi', branch: 'CSE', aboutMe: '' }
    expect(validateProfile({ ...base, semester: 9 }).semester).toBeDefined()
    expect(validateProfile({ ...base, semester: 5 })).toEqual({})
  })

  it('exchange request needs a skill to offer and a real message', () => {
    const errors = validateExchangeRequest({ offer: '', message: 'hi' })
    expect(errors.offer).toBeDefined()
    expect(errors.message).toBeDefined()
  })

  it('review text needs at least 5 characters', () => {
    expect(validateReview({ text: 'ok' }).text).toBeDefined()
    expect(validateReview({ text: 'Very helpful' })).toEqual({})
  })
})
