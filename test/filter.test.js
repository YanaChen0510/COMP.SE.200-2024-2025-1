import { expect } from 'chai'
import * as td from 'testdouble'
import filter from '../src/filter.js'

// Oracle: the documentation comment of filter.js (@example and description,
// "returning an array of all elements predicate returns truthy for"),
// lodash filter documentation, and Scenario 1 of our test plan.
// Plan 4.1: loops run zero, once and many times, input lists stay the same,
// testdouble spies check what filter passes to the predicate.

describe('filter.js – unit tests', () => {
  afterEach(() => td.reset())

  it('FI-01: keeps only active users like the @example', () => {
    const users = [
      { user: 'barney', active: true },
      { user: 'fred', active: false }
    ]
    expect(filter(users, ({ active }) => active)).to.deep.equal([users[0]])
  })

  it('FI-02: keeps the elements that match when some match', () => {
    expect(filter([1, 2, 3, 4], (n) => n % 2 === 0)).to.deep.equal([2, 4])
  })

  it('FI-03: keeps all elements when all match', () => {
    expect(filter([1, 2, 3], () => true)).to.deep.equal([1, 2, 3])
  })

  it('FI-04: returns [] when no element matches (#3)', () => {
    expect(filter([1, 2, 3], () => false)).to.deep.equal([])
  })

  it('FI-05: returns [] for an empty array (#3)', () => {
    expect(filter([], () => true)).to.deep.equal([])
  })

  it('FI-06: returns [] when the array is null (#3)', () => {
    expect(filter(null, () => true)).to.deep.equal([])
  })

  it('FI-07: treats truthy return values as a match', () => {
    expect(filter([0, 1, 2], (n) => n)).to.deep.equal([1, 2])
  })

  it('FI-08: calls the predicate once per element with (value, index, array)', () => {
    const predicate = td.func('predicate')
    const input = ['a', 'b', 'c']

    filter(input, predicate)

    const calls = td.explain(predicate).calls.map((c) => c.args)
    expect(calls).to.have.lengthOf(3)
    expect(calls[0]).to.deep.equal(['a', 0, input])
    expect(calls[1]).to.deep.equal(['b', 1, input])
    expect(calls[2]).to.deep.equal(['c', 2, input])
  })

  it('FI-09: does not change the input array and returns a new array', () => {
    const input = [1, 2, 3]
    const result = filter(input, () => true)
    expect(input).to.deep.equal([1, 2, 3])
    expect(result).to.not.equal(input)
  })

  it('FI-10: Scenario 1, keeps honey that costs at most 15 EUR', () => {
    const products = [
      { name: 'Clover honey', price: 12.50, category: 'Honey' },
      { name: 'Manuka honey', price: 29.90, category: 'Honey' },
      { name: 'Rye bread', price: 4.90, category: 'Bakery' },
      { name: 'Forest honey', price: 9.90 } // category left blank by the producer
    ]
    const result = filter(products, (p) => p.category === 'Honey' && p.price <= 15)

    expect(result).to.deep.equal([products[0]])
  })

  it('FI-11: Scenario 1, keeps the right products out of the 100 the back-end returns', () => {
    // prices 1, 2, ..., 100 EUR, so 15 of them are at most 15 EUR
    const products = Array.from({ length: 100 }, (_, i) => ({ id: i + 1, price: i + 1 }))
    const result = filter(products, (p) => p.price <= 15)

    expect(result).to.have.lengthOf(15)
    expect(result[14]).to.deep.equal({ id: 15, price: 15 })
  })

  it('FI-12: Scenario 1, returns [] when the price limit removes every product (#3)', () => {
    const products = [{ name: 'Manuka honey', price: 29.90, category: 'Honey' }]
    expect(filter(products, (p) => p.price <= 15)).to.deep.equal([])
  })

  it('FI-13: runs the loop once for a one-element array', () => {
    const predicate = td.func('predicate')
    td.when(predicate('x', 0, td.matchers.anything())).thenReturn(true)

    expect(filter(['x'], predicate)).to.deep.equal(['x'])
    expect(td.explain(predicate).callCount).to.equal(1)
  })

  it('FI-14: throws a TypeError when the predicate is not a function (invalid value)', () => {
    expect(() => filter([1, 2], undefined)).to.throw(TypeError)
  })
})