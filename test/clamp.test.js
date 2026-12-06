import { expect } from 'chai'
import clamp from '../src/clamp.js'

describe('clamp.js - self-designed tests (Part 1 plan, Appendix E)', () => {

  // CL-01: Check the first example from the code comment
  it('CL-01: should return the lower limit for a value below the range', () => {
    const result = clamp(-10, -5, 5)

    expect(result).to.equal(-5)
  })

  // CL-02: Check the second example from the code comment
  it('CL-02: should return the upper limit for a value above the range (#5)', () => {
    const result = clamp(10, -5, 5)

    expect(result).to.equal(5)
  })

  // CL-03: Check that a normal quantity stays the same
  it('CL-03: should keep a quantity that is inside the range (#5)', () => {
    const result = clamp(50, 1, 99)

    expect(result).to.equal(50)
  })

  // CL-04: Check a quantity below the lowest limit
  it('CL-04: should raise a quantity below the lowest limit to the limit', () => {
    const result = clamp(0, 1, 99)

    expect(result).to.equal(1)
  })

  // CL-05: Check the lowest allowed quantity
  it('CL-05: should keep the lowest allowed quantity', () => {
    const result = clamp(1, 1, 99)

    expect(result).to.equal(1)
  })

  // CL-06: Check the highest allowed quantity
  it('CL-06: should keep the highest allowed quantity (#5)', () => {
    const result = clamp(99, 1, 99)

    expect(result).to.equal(99)
  })

  // CL-07: Check a quantity above the highest limit
  it('CL-07: should lower a quantity above the highest limit to the limit (#5)', () => {
    const result = clamp(100, 1, 99)

    expect(result).to.equal(99)
  })

  // CL-08: Check a decimal price
  it('CL-08: should keep a decimal price that is inside the range (#5)', () => {
    const result = clamp(15.5, 0, 1000)

    expect(result).to.equal(15.5)
  })

  // CL-09: Check text that is not a number
  it('CL-09: should return NaN for text that is not a number', () => {
    const result = clamp('abc', 0, 1000)

    expect(result).to.be.NaN
  })

})

describe('clamp.js - AI-generated tests (Copilot)', () => {
  it('CL-AI-01: returns value when inside range (#5)', () => {
    expect(clamp(5, 0, 10)).to.equal(5);
  });
  it('CL-AI-02: returns min when value is below range', () => {
    expect(clamp(-5, 0, 10)).to.equal(0);
  });
  it('CL-AI-03: returns max when value is above range (#5)', () => {
    expect(clamp(15, 0, 10)).to.equal(10);
  });
  it('CL-AI-04: keeps value equal to min boundary', () => {
    expect(clamp(0, 0, 10)).to.equal(0);
  });
  it('CL-AI-05: keeps value equal to max boundary (#5)', () => {
    expect(clamp(10, 0, 10)).to.equal(10);
  });
  it('CL-AI-06: handles negative ranges (#5)', () => {
    expect(clamp(-7, -10, -5)).to.equal(-7);
  });
  it('CL-AI-07: clamps below negative range', () => {
    expect(clamp(-20, -10, -5)).to.equal(-10);
  });
  it('CL-AI-08: clamps above negative range (#5)', () => {
    expect(clamp(0, -10, -5)).to.equal(-5);
  });
  it('CL-AI-09: handles decimal values (#5)', () => {
    expect(clamp(2.5, 0, 5)).to.equal(2.5);
  });
  it('CL-AI-10: returns NaN for NaN input', () => {
    expect(clamp(NaN, 0, 10)).to.be.NaN;
  });
  it('CL-AI-11: returns NaN for non-numeric string', () => {
    expect(clamp('abc', 0, 10)).to.be.NaN;
  });
  it('CL-AI-12: returns NaN for undefined input', () => {
    expect(clamp(undefined, 0, 10)).to.be.NaN;
  });
  // NOTE: the AI expected a wrong result here. +null is 0 in JavaScript,
  // so clamp(null, 0, 10) should return 0, not NaN. See AI log section 5.
  it('CL-AI-13: returns NaN for null input', () => {
    expect(clamp(null, 0, 10)).to.be.NaN;
  });
})


describe('clamp.js - extra tests for coverage (added in Part 2)', () => {

  // CL-10: Check a lower limit that is not a number (it should be used as 0)
  it('CL-10: should use 0 when the lower limit is not a number (#5)', () => {
    const result = clamp(5, NaN, 10)

    expect(result).to.equal(5)
  })

  // CL-11: Check an upper limit that is not a number (it should be used as 0)
  it('CL-11: should use 0 when the upper limit is not a number', () => {
    const result = clamp(5, 0, NaN)

    expect(result).to.equal(0)
  })

  // CL-12: Check when the lower and upper limits are the same
  it('CL-12: should return the limit when lower and upper are the same', () => {
    const result = clamp(5, 5, 5)

    expect(result).to.equal(5)
  })

});
