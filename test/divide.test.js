import { expect } from 'chai'
import divide from '../src/divide.js'

describe('divide.js - self-designed tests', () => {

  // DI-01: Check the example from the code comment
  it('DI-01: should divide 6 by 4 (#6)', () => {
    const result = divide(6, 4)

    expect(result).to.equal(1.5)
  })

  // DI-02: Check the price per kilo (Scenario 1, step 4)
  it('DI-02: should count the price per kilo for a 0.5 kg product (#6)', () => {
    const result = divide(7.5, 0.5)

    expect(result).to.equal(15)
  })

  // DI-03: Check the page count before rounding (Scenario 1, step 4)
  it('DI-03: should divide 230 products by 20 per page (#6)', () => {
    const result = divide(230, 20)

    expect(result).to.equal(11.5)
  })

  // DI-04: Check dividing a number by itself
  it('DI-04: should return 1 when a number is divided by itself', () => {
    const result = divide(5, 5)

    expect(result).to.equal(1)
  })

  // DI-05: Check 0 divided by a number
  it('DI-05: should return 0 when 0 is divided by a number (#6)', () => {
    const result = divide(0, 5)

    expect(result).to.equal(0)
  })

  // DI-06: Check a negative number
  it('DI-06: should divide a negative number (#6)', () => {
    const result = divide(-6, 2)

    expect(result).to.equal(-3)
  })

  // DI-07: Check dividing by 0
  it('DI-07: should return Infinity when a number is divided by 0 (#6)', () => {
    const result = divide(5, 0)

    expect(result).to.equal(Infinity)
  })

  // DI-08: Check a value that is not a number
  it('DI-08: should return NaN when the first value is NaN (#6)', () => {
    const result = divide(NaN, 2)

    expect(result).to.be.NaN
  })

  // DI-09: Check numbers written as text
  it('DI-09: should return a number for numbers written as text (#6)', () => {
    const result = divide('6', '4')

    expect(result).to.equal(1.5)
  })

  // DI-10: Check when no values are given
  it('DI-10: should return 1 when no values are given', () => {
    const result = divide()

    expect(result).to.equal(1)
  })

})