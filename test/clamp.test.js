import { expect } from 'chai'
import clamp from '../src/clamp.js'

describe('clamp.js - self-designed tests (Part 1 plan, Appendix E)', () => {

  // CL-01: Check the first example from the code comment
  it('CL-01: should return the lower limit for a value below the range', () => {
    const result = clamp(-10, -5, 5)

    expect(result).to.equal(-5)
  })

  // CL-02: Check the second example from the code comment
  it('CL-02: should return the upper limit for a value above the range (#5)', () => {
    const result = clamp(10, -5, 5)

    expect(result).to.equal(5)
  })

  // CL-03: Check that a normal quantity stays the same
  it('CL-03: should keep a quantity that is inside the range (#5)', () => {
    const result = clamp(50, 1, 99)

    expect(result).to.equal(50)
  })

  // CL-04: Check a quantity below the lowest limit
  it('CL-04: should raise a quantity below the lowest limit to the limit', () => {
    const result = clamp(0, 1, 99)

    expect(result).to.equal(1)
  })

  // CL-05: Check the lowest allowed quantity
  it('CL-05: should keep the lowest allowed quantity', () => {
    const result = clamp(1, 1, 99)

    expect(result).to.equal(1)
  })

  // CL-06: Check the highest allowed quantity
  it('CL-06: should keep the highest allowed quantity (#5)', () => {
    const result = clamp(99, 1, 99)

    expect(result).to.equal(99)
  })

  // CL-07: Check a quantity above the highest limit
  it('CL-07: should lower a quantity above the highest limit to the limit (#5)', () => {
    const result = clamp(100, 1, 99)

    expect(result).to.equal(99)
  })

  // CL-08: Check a decimal price
  it('CL-08: should keep a decimal price that is inside the range (#5)', () => {
    const result = clamp(15.5, 0, 1000)

    expect(result).to.equal(15.5)
  })

  // CL-09: Check text that is not a number
  it('CL-09: should return NaN for text that is not a number', () => {
    const result = clamp('abc', 0, 1000)

    expect(result).to.be.NaN
  })

})