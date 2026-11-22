import { expect } from 'chai'
import add from '../src/add.js'

describe('Environment check', () => {
  it('add(6, 4) returns 10', () => {
    expect(add(6, 4)).to.equal(10)
  })
})
