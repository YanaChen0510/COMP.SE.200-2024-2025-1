import { expect } from 'chai'
import toNumber from '../src/toNumber.js'

describe('toNumber.js - self-designed tests', () => {

  // TN-01: Check the first example from the code comment
  it('TN-01: should return the same number for a decimal number', () => {
    const result = toNumber(3.2)

    expect(result).to.equal(3.2)
  })

  // TN-02: Check the smallest positive number (example from the code comment)
  it('TN-02: should return Number.MIN_VALUE unchanged', () => {
    const result = toNumber(Number.MIN_VALUE)

    expect(result).to.equal(5e-324)
  })

  // TN-03: Check Infinity (example from the code comment)
  it('TN-03: should return Infinity unchanged', () => {
    const result = toNumber(Infinity)

    expect(result).to.equal(Infinity)
  })

  // TN-04: Check a number written as text (example from the code comment)
  it('TN-04: should convert number text to a number', () => {
    const result = toNumber('3.2')

    expect(result).to.equal(3.2)
  })

  // TN-05: Check a price typed in a form with spaces around it
  it('TN-05: should remove spaces around a price written as text', () => {
    const result = toNumber('  15.50  ')

    expect(result).to.equal(15.5)
  })

  // TN-06: Check a quantity typed as text
  it('TN-06: should convert a quantity written as text', () => {
    const result = toNumber('3')

    expect(result).to.equal(3)
  })

  // TN-07: Check a negative number written as text
  it('TN-07: should convert a negative number written as text', () => {
    const result = toNumber('-2')

    expect(result).to.equal(-2)
  })

  // TN-08: Check text that is not a number
  it('TN-08: should return NaN for text that is not a number', () => {
    const result = toNumber('abc')

    expect(result).to.be.NaN
  })

  // TN-09: Check text that starts with a number but has letters after it
  it('TN-09: should return NaN for a number with letters after it', () => {
    const result = toNumber('12abc')

    expect(result).to.be.NaN
  })

  // TN-10: Check a price with a comma, as people write it in Finland
  it('TN-10: should return NaN for a price written with a comma', () => {
    const result = toNumber('15,50')

    expect(result).to.be.NaN
  })

  // TN-11: Check undefined (for example an empty form field)
  it('TN-11: should return NaN for undefined', () => {
    const result = toNumber(undefined)

    expect(result).to.be.NaN
  })

  // TN-12: Check null
  it('TN-12: should return 0 for null', () => {
    const result = toNumber(null)

    expect(result).to.equal(0)
  })

  // TN-13: Check a symbol
  it('TN-13: should return NaN for a symbol', () => {
    const result = toNumber(Symbol('price'))

    expect(result).to.be.NaN
  })

  // TN-14: Check an array with one number text
  it('TN-14: should convert an array with one number text', () => {
    const result = toNumber(['5'])

    expect(result).to.equal(5)
  })

  // TN-15: Check an object that has its own valueOf function
  it('TN-15: should use valueOf of an object', () => {
    const price = { valueOf: () => 7 }

    const result = toNumber(price)

    expect(result).to.equal(7)
  })

  // TN-16: Check binary and octal text
  it('TN-16: should convert binary and octal text', () => {
    expect(toNumber('0b101')).to.equal(5)
    expect(toNumber('0o17')).to.equal(15)
  })

  // TN-17: Check a hexadecimal text with a sign
  it('TN-17: should return NaN for a hexadecimal text with a sign', () => {
    const result = toNumber('-0x1f')

    expect(result).to.be.NaN
  })

})