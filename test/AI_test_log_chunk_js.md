AI test log – chunk.js
Person: Yaqin Chen
Date: 29/11/2026
Tool: Microsoft 365 Copilot (TUNI login)

1. Prompt (exact text):

Write unit tests with Mocha and Chai for the JavaScript function below.
The project uses ES modules ("type": "module"), so import the function with:
import chunk from '../src/chunk.js'
and import expect with:
import { expect } from 'chai'

Cover normal cases, boundary values and invalid inputs.
Put all tests in one describe block and give each test a short name that says what it checks.

Here is the source code of src/chunk.js:



2. Raw AI output (paste everything, do not edit):

import chunk from '../src/chunk.js'
import { expect } from 'chai'

describe('chunk', () => {
  it('splits array into equal sized chunks', () => {
    expect(chunk(['a', 'b', 'c', 'd'], 2))
      .to.deep.equal([['a', 'b'], ['c', 'd']])
  })

  it('keeps remainder in last chunk', () => {
    expect(chunk(['a', 'b', 'c', 'd'], 3))
      .to.deep.equal([['a', 'b', 'c'], ['d']])
  })

  it('uses size 1 by default', () => {
    expect(chunk(['a', 'b', 'c']))
      .to.deep.equal([['a'], ['b'], ['c']])
  })

  it('returns one chunk when size exceeds length', () => {
    expect(chunk([1, 2, 3], 10))
      .to.deep.equal([[1, 2, 3]])
  })

  it('returns empty array for empty input array', () => {
    expect(chunk([], 2)).to.deep.equal([])
  })

  it('returns empty array for null input', () => {
    expect(chunk(null, 2)).to.deep.equal([])
  })

  it('returns empty array for undefined input', () => {
    expect(chunk(undefined, 2)).to.deep.equal([])
  })

  it('returns empty array when size is zero', () => {
    expect(chunk([1, 2, 3], 0)).to.deep.equal([])
  })

  it('returns empty array when size is negative', () => {
    expect(chunk([1, 2, 3], -1)).to.deep.equal([])
  })

  it('converts fractional size to integer', () => {
    expect(chunk([1, 2, 3, 4, 5], 2.9))
      .to.deep.equal([[1, 2], [3, 4], [5]])
  })

  it('handles string size that can be converted to number', () => {
    expect(chunk([1, 2, 3, 4], '2'))
      .to.deep.equal([[1, 2], [3, 4]])
  })

  it('returns empty array for NaN size', () => {
    expect(chunk([1, 2, 3], NaN)).to.deep.equal([])
  })
})


3. Time:
   - Writing the prompt and getting the answer: 1 min
   - Fixing the code so it runs: 2 min
   - (For comparison) our own CH-01 to CH-09 took: 42 min

4. Changes I made and why:
Removed the two import lines (already at the top of the file). Renamed the describe block and added IDs CH-AI-01 to CH-AI-12 to follow our naming rules. No expected results were changed.

5. Results:
   - Number of AI tests: 12
   - Passing: 6   Failing: 6
   - Found issue #1 (resIndex)?  yes  (CH-AI-01、02、03、10、11)
   - Found issue #2 (slice padding)?  yes   (CH-AI-02、04、10)

6. Observations:
   - Where did the AI take its expected results from? (@example / lodash / the current code / guess)
   - Wrong or useless tests:
   - Cases the AI had that we did not have:
   - Cases we had that the AI did not have: