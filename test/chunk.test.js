
import { expect } from 'chai'
import chunk from '../src/chunk.js'

describe('chunk.js - self-designed tests (Part 1 plan, Appendix E)', () => {

  // CH-01: Check the example from the code comment
  it('CH-01: should split an array into groups of the specified size (#1)', () => {
    const result = chunk(['a', 'b', 'c', 'd'], 2)

    expect(result).to.deep.equal([['a', 'b'], ['c', 'd']])
  })

  // CH-02: Check that the last group gets the remaining items
  it('CH-02: should put remaining items in the last group (#1, #2)', () => {
    const result = chunk(['a', 'b', 'c', 'd'], 3)

    expect(result).to.deep.equal([['a', 'b', 'c'], ['d']])
  })

  // CH-03: Check that size 1 is used when no size is given
  it('CH-03: should use size 1 when no size is specified (#1)', () => {
    const result = chunk(['a', 'b', 'c'])

    expect(result).to.deep.equal([['a'], ['b'], ['c']])
  })

  // CH-04: Check a list that fits exactly one page
  it('CH-04: should return one group when the array fits exactly', () => {
    const result = chunk([1, 2, 3], 3)

    expect(result).to.deep.equal([[1, 2, 3]])
  })

  // CH-05: Check a list shorter than one page
  it('CH-05: should return one group when the array is shorter than the size (#2)', () => {
    const result = chunk([1, 2, 3], 5)

    expect(result).to.deep.equal([[1, 2, 3]])
  })

  // CH-06: Check that size 0 gives no groups
  it('CH-06: should return an empty array when size is 0', () => {
    const result = chunk([1, 2, 3], 0)

    expect(result).to.deep.equal([])
  })

  // CH-07: Check an empty list
  it('CH-07: should return an empty array for an empty list', () => {
    const result = chunk([], 2)

    expect(result).to.deep.equal([])
  })

  // CH-08: Check that a missing list does not crash
  it('CH-08: should return an empty array when the list is null', () => {
    const result = chunk(null, 2)

    expect(result).to.deep.equal([])
  })

  // CH-09: Check our Scenario 1 case
  it('CH-09: should correctly split a list of 230 products into 12 groups (#1, #2)', () => {
    const products = Array.from({ length: 230 }, (_, i) => i + 1)

    const result = chunk(products, 20)

    expect(result).to.have.lengthOf(12)

    // The first 11 groups should contain 20 products each
    for (let i = 0; i < 11; i++) {
      expect(result[i]).to.have.lengthOf(20)
    }

    // The last group should contain the remaining 10 products
    expect(result[11]).to.have.lengthOf(10)

    // All products should be preserved
    expect(result.flat()).to.deep.equal(products)
  })

})
