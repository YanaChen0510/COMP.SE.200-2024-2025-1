import { expect } from 'chai'
import * as td from 'testdouble'
import map from '../src/map.js'

// Oracle: the documentation comment of map.js (@example and description),
// lodash map documentation, and Scenario 1 and 2 of our test plan.
// Plan 4.1: loops run zero, once and many times, input lists stay the same,
// testdouble spies check what map passes to the iteratee.

describe('map.js – unit tests', () => {
  afterEach(() => td.reset())

  it('MA-01: squares [4, 8] like the @example', () => {
    const square = (n) => n * n
    expect(map([4, 8], square)).to.deep.equal([16, 64])
  })

  it('MA-02: returns [] for an empty array', () => {
    expect(map([], (n) => n)).to.deep.equal([])
  })

  it('MA-03: returns [] when the array is null', () => {
    expect(map(null, (n) => n)).to.deep.equal([])
  })

  it('MA-04: returns [] when the array is undefined', () => {
    expect(map(undefined, (n) => n)).to.deep.equal([])
  })

  it('MA-05: calls the iteratee once per element with (value, index, array)', () => {
    const iteratee = td.func('iteratee')
    const input = ['a', 'b', 'c']

    map(input, iteratee)

    const calls = td.explain(iteratee).calls.map((c) => c.args)
    expect(calls).to.have.lengthOf(3)
    expect(calls[0]).to.deep.equal(['a', 0, input])
    expect(calls[1]).to.deep.equal(['b', 1, input])
    expect(calls[2]).to.deep.equal(['c', 2, input])
  })

  it('MA-06: puts the value returned by the iteratee into the result', () => {
    const iteratee = td.func('iteratee')
    td.when(iteratee('a', 0, td.matchers.anything())).thenReturn('A')
    td.when(iteratee('b', 1, td.matchers.anything())).thenReturn('B')

    expect(map(['a', 'b'], iteratee)).to.deep.equal(['A', 'B'])
  })

  it('MA-07: does not change the input array', () => {
    const input = [1, 2, 3]
    map(input, (n) => n * 10)
    expect(input).to.deep.equal([1, 2, 3])
  })

  it('MA-08: returns a new array, not the input array', () => {
    const input = [1, 2, 3]
    const result = map(input, (n) => n)
    expect(result).to.not.equal(input)
    expect(result).to.deep.equal(input)
  })

  it('MA-09: Scenario 2, computes cart line totals (price x quantity)', () => {
    // Plan example: three jars of honey and bread. Prices are our assumption.
    const cart = [
      { name: 'honey', price: 7.50, qty: 3 },
      { name: 'bread', price: 4.90, qty: 1 }
    ]
    const lineTotals = map(cart, (line) => line.price * line.qty)

    expect(lineTotals).to.have.lengthOf(2)
    expect(lineTotals[0]).to.be.closeTo(22.50, 0.001)
    expect(lineTotals[1]).to.be.closeTo(4.90, 0.001)
  })

  it('MA-10: Scenario 1, keeps products with blank optional fields', () => {
    const products = [
      { name: 'Clover honey', category: 'Honey' },
      { name: 'Forest honey' } // producer left the category blank
    ]
    const rows = map(products, (p) => `${p.name} (${p.category ?? 'not specified'})`)

    expect(rows).to.deep.equal(['Clover honey (Honey)', 'Forest honey (not specified)'])
  })

  it('MA-11: runs the loop once for a one-element array', () => {
    const iteratee = td.func('iteratee')
    td.when(iteratee(5, 0, td.matchers.anything())).thenReturn(50)

    expect(map([5], iteratee)).to.deep.equal([50])
    expect(td.explain(iteratee).callCount).to.equal(1)
  })

  it('MA-12: Scenario 1, makes one display row for each of the 100 products from the back-end', () => {
    const products = Array.from({ length: 100 }, (_, i) => ({ id: i + 1 }))
    const rows = map(products, (p) => `Product ${p.id}`)

    expect(rows).to.have.lengthOf(100)
    expect(rows[0]).to.equal('Product 1')
    expect(rows[99]).to.equal('Product 100')
  })

  it('MA-13: throws a TypeError when the iteratee is not a function (invalid value)', () => {
    expect(() => map([1, 2], undefined)).to.throw(TypeError)
  })
})