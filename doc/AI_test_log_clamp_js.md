AI test log – clamp.js
Person: Hasini Athukorale
Date: 06/12/2026
Tool: Microsoft 365 Copilot (TUNI login)

1. Prompt (exact text):

Write unit tests with Mocha and Chai for the JavaScript function below.
The project uses ES modules ("type": "module"), so import the function with:
import clamp from '../src/clamp.js'
and import expect with:
import { expect } from 'chai'

Cover normal cases, boundary values and invalid inputs.
Put all tests in one describe block and give each test a short name that says what it checks.

Here is the source code of src/clamp.js:

[The full content of src/clamp.js was pasted here.]

2. Raw AI output (paste everything, do not edit):

import { expect } from 'chai';
import clamp from '../src/clamp.js';
describe('clamp', () => {
  it('returns value when inside range', () => {
    expect(clamp(5, 0, 10)).to.equal(5);
  });
  it('returns min when value is below range', () => {
    expect(clamp(-5, 0, 10)).to.equal(0);
  });
  it('returns max when value is above range', () => {
    expect(clamp(15, 0, 10)).to.equal(10);
  });
  it('keeps value equal to min boundary', () => {
    expect(clamp(0, 0, 10)).to.equal(0);
  });
  it('keeps value equal to max boundary', () => {
    expect(clamp(10, 0, 10)).to.equal(10);
  });
  it('handles negative ranges', () => {
    expect(clamp(-7, -10, -5)).to.equal(-7);
  });
  it('clamps below negative range', () => {
    expect(clamp(-20, -10, -5)).to.equal(-10);
  });
  it('clamps above negative range', () => {
    expect(clamp(0, -10, -5)).to.equal(-5);
  });
  it('handles decimal values', () => {
    expect(clamp(2.5, 0, 5)).to.equal(2.5);
  });
  it('returns NaN for NaN input', () => {
    expect(clamp(NaN, 0, 10)).to.be.NaN;
  });
  it('returns NaN for non-numeric string', () => {
    expect(clamp('abc', 0, 10)).to.be.NaN;
  });
  it('returns NaN for undefined input', () => {
    expect(clamp(undefined, 0, 10)).to.be.NaN;
  });
  it('returns NaN for null input', () => {
    expect(clamp(null, 0, 10)).to.be.NaN;
  });
});

This keeps all tests in a single describe block and covers:
- Normal cases (inside range, decimals, negative ranges)
- Boundary values (exactly at min and max)
- Out-of-range values (below and above limits)
- Invalid inputs (NaN, string, undefined, null)


3. Time:
   - Writing the prompt and getting the answer: about 3 min
   - Checking the tests and fixing the code so it runs: about 17 min (I checked every expected value and found that CL-AI-13 was wrong)
   - (For comparison) our own CL-01 to CL-09 took: about 30 min (coding only. Designing the cases in Part 1 took extra time.)

4. Changes I made and why:
Removed the two import lines (already at the top of the file). Renamed the describe block and added IDs CL-AI-01 to CL-AI-13 to follow our naming rules. Added (#5) to the tests that fail because of issue #5. Added a NOTE comment above CL-AI-13 because its expected result is wrong. No expected results were changed.

5. Results:
   - Number of AI tests: 13
   - Passing: 6   Failing: 7
   - Found issue #5 (reversed comparisons)?  yes  (CL-AI-01, 03, 05, 06, 08, 09)
   - Failed because the AI expected something wrong:  CL-AI-13

6. Observations:
   - Where did the AI take its expected results from? (@example / lodash / the current code / guess)
   From the normal meaning of "clamp" (keep a number between two limits) and from lodash behaviour, not from the current code. It did not use the two @example lines from the code comment, it made its own numbers (0 to 10). If the AI had followed the comparisons in the code, it would have expected the lower limit almost every time and the bug would have stayed hidden. It did not do this, so its tests found issue #5. But Copilot did not say that the code has a bug, it only wrote the tests.
   - Wrong or useless tests:
   CL-AI-13 has a wrong expected result. Copilot expected NaN for null, but +null is 0 in JavaScript, so clamp(null, 0, 10) should return 0. The code comment says nothing about null, so the AI guessed. It looked correct at first, and I only saw the mistake after checking what +null gives. CL-AI-02, 04 and 07 pass, but only because their expected result is the lower limit, which the buggy code returns for almost everything (the same as CL-01, 04 and 05 in our suite).
   - Cases the AI had that we did not have:
   Negative ranges (CL-AI-06 to 08), NaN, undefined and null as the number (CL-AI-10, 12, 13). These are the invalid inputs that our Part 1 feedback asked for.
   - Cases we had that the AI did not have:
   The two @example lines (CL-01, CL-02). Our store values: quantity 1 to 99 (CL-03 to CL-07, Scenario 2) and a price of 15.50 € with a 0–1000 € filter (CL-08, Scenario 1). The AI did not know the store, so it used simple numbers like 0 to 10. It also did not test limits that are not numbers or lower = upper. We found these later with coverage and added CL-10 to CL-12.