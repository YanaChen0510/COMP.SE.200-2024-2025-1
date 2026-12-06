import { expect } from 'chai'
import isEmpty from '../src/isEmpty.js'

describe('isEmpty.js - self-designed tests', () => {

  // IE-01: Check null (example from the code comment)
  it('IE-01: should return true for null', () => {
    const result = isEmpty(null)

    expect(result).to.equal(true)
  })

  // IE-02: Check a boolean (example from the code comment)
  it('IE-02: should return true for true', () => {
    const result = isEmpty(true)

    expect(result).to.equal(true)
  })

  // IE-03: Check a number (example from the code comment)
  it('IE-03: should return true for a number', () => {
    const result = isEmpty(1)

    expect(result).to.equal(true)
  })

  // IE-04: Check an array with items (example from the code comment)
  it('IE-04: should return false for an array with items', () => {
    const result = isEmpty([1, 2, 3])

    expect(result).to.equal(false)
  })

  // IE-05: Check text (example from the code comment)
  it('IE-05: should return false for text', () => {
    const result = isEmpty('abc')

    expect(result).to.equal(false)
  })

  // IE-06: Check an object with a property (example from the code comment)
  it('IE-06: should return false for an object with a property', () => {
    const result = isEmpty({ 'a': 1 })

    expect(result).to.equal(false)
  })

  // IE-07: Check an empty shopping cart
  it('IE-07: should return true for an empty cart array', () => {
    const result = isEmpty([])

    expect(result).to.equal(true)
  })

  // IE-08: Check an empty search box
  it('IE-08: should return true for empty text', () => {
    const result = isEmpty('')

    expect(result).to.equal(true)
  })

  // IE-09: Check an empty filter object (no filters chosen)
  it('IE-09: should return true for an empty object', () => {
    const result = isEmpty({})

    expect(result).to.equal(true)
  })

  // IE-10: Check undefined (for example a missing value)
  it('IE-10: should return true for undefined', () => {
    const result = isEmpty(undefined)

    expect(result).to.equal(true)
  })

  // IE-11: Check a product object that is not empty
  it('IE-11: should return false for a product object', () => {
    const product = { name: 'Apple', price: 0.5 }

    const result = isEmpty(product)

    expect(result).to.equal(false)
  })

  // IE-12: Check an object with only length 0 (it is not a real list)
  it('IE-12: should return false for an object that only has length 0', () => {
    const result = isEmpty({ length: 0 })

    expect(result).to.equal(false)
  })

  // IE-13: Check an empty Map and a Map with one item
  it('IE-13: should check the size of a Map', () => {
    const emptyMap = new Map()
    const fullMap = new Map([['apple', 2]])

    expect(isEmpty(emptyMap)).to.equal(true)
    expect(isEmpty(fullMap)).to.equal(false)
  })

  // IE-14: Check an empty Set and a Set with one item
  it('IE-14: should check the size of a Set', () => {
    const emptySet = new Set()
    const fullSet = new Set(['apple'])

    expect(isEmpty(emptySet)).to.equal(true)
    expect(isEmpty(fullSet)).to.equal(false)
  })

  // IE-15: Check an arguments object
  it('IE-15: should return true for empty arguments', () => {
    const args = (function () { return arguments })()

    const result = isEmpty(args)

    expect(result).to.equal(true)
  })

  // IE-16: Check an object that only has inherited properties
  it('IE-16: should return true for an object with only inherited properties', () => {
    const value = Object.create({ inherited: 1 })

    const result = isEmpty(value)

    expect(result).to.equal(true)
  })

  // IE-17: Check the prototype of a class
  it('IE-17: should return true for an empty class prototype', () => {
    class Product {}

    const result = isEmpty(Product.prototype)

    expect(result).to.equal(true)
  })

})