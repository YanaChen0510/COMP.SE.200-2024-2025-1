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

[The full content of src/chunk.js was pasted here.]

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
   - (For comparison) our own CH-01 to CH-09 took: 42 min (coding only. Designing the cases in Part 1 took extra time.)

4. Changes I made and why:
Removed the two import lines (already at the top of the file). Renamed the describe block and added IDs CH-AI-01 to CH-AI-12 to follow our naming rules. No expected results were changed.

5. Results:
   - Number of AI tests: 12
   - Passing: 6   Failing: 6
   - Found issue #1 (resIndex)?  yes  (CH-AI-01、02、03、10、11)
   - Found issue #2 (slice padding)?  yes   (CH-AI-02、04、10)

6. Observations:
   - Where did the AI take its expected results from? (@example / lodash / the current code / guess)
   Mostly from the documentation comment and from lodash behaviour, not from the current code. CH-AI-01 and CH-AI-02 are the two @example lines of chunk.js. CH-AI-03 follows the default value `size = 1` in the function signature. CH-AI-04, CH-AI-10 and CH-AI-11 match how lodash chunk works. If the AI had taken its expected results from the loop in the code, it would have expected [['c', 'd'], undefined] and the bugs would have stayed hidden. It did not do this, so its tests found both bugs.
   - Wrong or useless tests: No test has a wrong expected result.
   - Cases the AI had that we did not have:undefined as the list (CH-AI-07), negative size (CH-AI-09), fractional size (CH-AI-10), size as a string (CH-AI-11) and NaN as size (CH-AI-12). These are invalid or unusual sizes that we did not think of.
   - Cases we had that the AI did not have:
   CH-04, a list that fills exactly one page. This is an important boundary value. CH-09, our Scenario 1 case with 230 products and pages of 20. It also checks that every product is still there after paging. The AI did not know the store, so it could not make this test.