import divide from './divide';

describe('divide function', () => {
  it('divides two numbers correctly', () => {
    expect(divide(10, 2)).toBe(5);
  });

  it('handles division resulting in decimal numbers', () => {
    expect(divide(7, 2)).toBeCloseTo(3.5);
  });

  it('throws an error when dividing by zero', () => {
    expect(() => divide(10, 0)).toThrow('Cannot divide by zero');
  });

  it('handles negative numbers', () => {
    expect(divide(-10, 2)).toBe(-5);
    expect(divide(10, -2)).toBe(-5);
  });
});
