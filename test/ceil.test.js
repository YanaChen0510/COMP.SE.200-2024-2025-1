import { expect } from 'chai'
import ceil from '../src/ceil.js'

describe('ceil.js - self-designed tests', () => {

  // CE-01: Check the first example from the code comment
  it('CE-01: should round 4.006 up to 5', () => {
    const result = ceil(4.006)

    expect(result).to.equal(5)
  })

  // CE-02: Check the second example from the code comment
  it('CE-02: should round 6.004 up to 2 decimals', () => {
    const result = ceil(6.004, 2)

    expect(result).to.equal(6.01)
  })

  // CE-03: Check the third example from the code comment
  it('CE-03: should round 6040 up to the next hundred', () => {
    const result = ceil(6040, -2)

    expect(result).to.equal(6100)
  })

  // CE-04: Check the number of pages (Scenario 1, step 4: 230 / 20 = 11.5)
  it('CE-04: should round 11.5 pages up to 12 pages', () => {
    const result = ceil(11.5)

    expect(result).to.equal(12)
  })

  // CE-05: Check a whole number of pages
  it('CE-05: should keep a whole number the same', () => {
    const result = ceil(12)

    expect(result).to.equal(12)
  })

  // CE-06: Check a price rounded up to cents
  it('CE-06: should round a price up to cents', () => {
    const result = ceil(12.341, 2)

    expect(result).to.equal(12.35)
  })

  // CE-07: Check a price that already has 2 decimals
  it('CE-07: should keep a price that already has 2 decimals', () => {
    const result = ceil(12.35, 2)

    expect(result).to.equal(12.35)
  })

  // CE-08: Check a negative number
  it('CE-08: should round a negative number up towards 0', () => {
    const result = ceil(-4.5)

    expect(result).to.equal(-4)
  })

  // CE-09: Check a value that is not a number
  it('CE-09: should return NaN for text that is not a number', () => {
    const result = ceil('abc')

    expect(result).to.be.NaN
  })

  // CE-10: Check a number written as text
  it('CE-10: should round a number written as text', () => {
    const result = ceil('4.2')

    expect(result).to.equal(5)
  })

})