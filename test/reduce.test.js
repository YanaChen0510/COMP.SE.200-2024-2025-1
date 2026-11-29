import { expect } from 'chai'
import * as td from 'testdouble'
import reduce from '../src/reduce.js'
import add from '../src/add.js'

// Oracle: the documentation comment of reduce.js (both @example lines and the
// description of the accumulator and the four iteratee arguments),
// lodash reduce documentation, and Scenario 2 of our test plan.
// Plan 4.1: loops run zero, once and many times, input lists stay the same,
// testdouble spies check what reduce passes to the iteratee.

describe('reduce.js – unit tests', () => {
  afterEach(() => td.reset())

  it('RE-01: sums [1, 2] from 0 like the first @example', () => {
    expect(reduce([1, 2], (sum, n) => sum + n, 0)).to.equal(3)
  })

  it('RE-02: groups object keys by value like the second @example', () => {
    const result = reduce({ a: 1, b: 2, c: 1 }, (acc, value, key) => {
      (acc[value] || (acc[value] = [])).push(key)
      return acc
    }, {})

    expect(result).to.have.all.keys('1', '2')
    expect(result['1']).to.have.members(['a', 'c'])
    expect(result['2']).to.deep.equal(['b'])
  })

  it('RE-03: uses the first element as accumulator when none is given', () => {
    expect(reduce([1, 2, 3], (sum, n) => sum + n)).to.equal(6)
  })

  it('RE-04: without accumulator, calls the iteratee length - 1 times', () => {
    const iteratee = td.func('iteratee')
    reduce([1, 2, 3], iteratee)
    expect(td.explain(iteratee).callCount).to.equal(2)
  })

  it('RE-05: with accumulator, calls the iteratee once per element', () => {
    const iteratee = td.func('iteratee')
    reduce([1, 2, 3], iteratee, 0)
    expect(td.explain(iteratee).callCount).to.equal(3)
  })

  it('RE-06: calls the iteratee with (accumulator, value, index, collection)', () => {
    const iteratee = td.func('iteratee')
    td.when(iteratee(0, 'a', 0, td.matchers.anything())).thenReturn('acc1')
    const input = ['a', 'b']

    const result = reduce(input, iteratee, 0)

    const calls = td.explain(iteratee).calls.map((c) => c.args)
    expect(calls[0]).to.deep.equal([0, 'a', 0, input])
    expect(calls[1]).to.deep.equal(['acc1', 'b', 1, input])
    expect(result).to.equal(undefined) // the stub returns nothing for the second call
  })

  it('RE-07: returns the accumulator for an empty array', () => {
    expect(reduce([], (sum, n) => sum + n, 0)).to.equal(0)
  })

  it('RE-08: returns undefined for an empty array without accumulator', () => {
    expect(reduce([], (sum, n) => sum + n)).to.equal(undefined)
  })

  it('RE-09: returns the accumulator when the collection is null', () => {
    expect(reduce(null, (sum, n) => sum + n, 0)).to.equal(0)
  })

  it('RE-10: works on an object without accumulator (first value is used)', () => {
    expect(reduce({ a: 1, b: 2, c: 3 }, (sum, n) => sum + n)).to.equal(6)
  })

  it('RE-11: does not change the input array', () => {
    const input = [1, 2, 3]
    reduce(input, (sum, n) => sum + n, 0)
    expect(input).to.deep.equal([1, 2, 3])
  })

  it('RE-12: Scenario 2, sums the cart line totals with add', () => {
    // three jars of honey (3 x 7.50) and bread (4.90), prices are our assumption
    const lineTotals = [22.50, 4.90]
    expect(reduce(lineTotals, add, 0)).to.be.closeTo(27.40, 0.001)
  })

  it('RE-13: returns the only element and does not call the iteratee (one element, no accumulator)', () => {
    const iteratee = td.func('iteratee')
    expect(reduce([7], iteratee)).to.equal(7)
    expect(td.explain(iteratee).callCount).to.equal(0)
  })

  it('RE-14: runs the loop once for one element with an accumulator', () => {
    const iteratee = td.func('iteratee')
    td.when(iteratee(0, 7, 0, td.matchers.anything())).thenReturn(7)

    expect(reduce([7], iteratee, 0)).to.equal(7)
    expect(td.explain(iteratee).callCount).to.equal(1)
  })

  it('RE-15: throws a TypeError when the iteratee is not a function (invalid value)', () => {
    expect(() => reduce([1, 2], undefined, 0)).to.throw(TypeError)
  })
})