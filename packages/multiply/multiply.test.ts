import multiply from './multiply';

describe('multiply function', () => {
  it('multiplies two positive numbers', () => {
    expect(multiply(3, 4)).toBe(12);
  });

  it('multiplies by zero', () => {
    expect(multiply(5, 0)).toBe(0);
    expect(multiply(0, 10)).toBe(0);
  });

  it('multiplies negative numbers', () => {
    expect(multiply(-3, 4)).toBe(-12);
    expect(multiply(3, -4)).toBe(-12);
    expect(multiply(-3, -4)).toBe(12);
  });

  it('multiplies decimals', () => {
    expect(multiply(1.5, 2)).toBeCloseTo(3);
    expect(multiply(2.5, 0.4)).toBeCloseTo(1);
  });
});
