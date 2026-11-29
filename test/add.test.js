import { expect } from 'chai'
import add from '../src/add.js'

// Oracle: the documentation comment of add.js (@example, @param {number},
// @returns {number}), lodash add documentation, and Scenario 2 of our test plan.

describe('add.js – unit tests', () => {
  it('AD-01: adds 6 and 4 like the @example', () => {
    expect(add(6, 4)).to.equal(10)
  })

  it('AD-02: adds zeros', () => {
    expect(add(0, 0)).to.equal(0)
  })

  it('AD-03: adds a negative and a positive number', () => {
    expect(add(-3, 5)).to.equal(2)
  })

  it('AD-04: adds two negative numbers', () => {
    expect(add(-2, -4)).to.equal(-6)
  })

  it('AD-05: adds decimals', () => {
    expect(add(1.5, 2.5)).to.equal(4)
  })

  it('AD-06: adds 0.1 and 0.2 close to 0.3', () => {
    expect(add(0.1, 0.2)).to.be.closeTo(0.3, 1e-9)
  })

  it('AD-07: Scenario 2, adds two cart lines 22.50 (honey) + 4.90 (bread)', () => {
    expect(add(22.50, 4.90)).to.be.closeTo(27.40, 0.001)
  })

  it('AD-08: returns Infinity for Infinity + 1', () => {
    expect(add(Infinity, 1)).to.equal(Infinity)
  })

  it('AD-09: returns NaN when one value is NaN', () => {
    expect(add(NaN, 1)).to.be.NaN
  })

  it('AD-10: returns 0 when no values are given', () => {
    expect(add()).to.equal(0)
  })

  it('AD-11: returns the given value when the second value is missing', () => {
    expect(add(5)).to.equal(5)
  })

  it('AD-12: returns the second value when the first is undefined', () => {
    expect(add(undefined, 5)).to.equal(5)
  })

  it('AD-13: treats null as 0', () => {
    expect(add(null, 5)).to.equal(5)
  })

  it('AD-14: returns a number for a numeric string, as @returns {number} says  (#4)', () => {
    // Scenario 2: a quantity or price typed by the user is a string.
    // The comment promises a number, so the cart total must stay a number.
    expect(add('6', 4)).to.be.a('number')
  })
})