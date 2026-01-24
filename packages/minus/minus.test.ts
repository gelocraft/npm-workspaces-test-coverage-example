import minus from './minus';

describe('minus function', () => {
  it('subtracts two positive numbers', () => {
    expect(minus(10, 4)).toBe(6);
  });

  it('subtracts negative numbers', () => {
    expect(minus(-5, -3)).toBe(-2);
    expect(minus(-5, 3)).toBe(-8);
  });

  it('subtracts decimals', () => {
    expect(minus(5.5, 2.2)).toBeCloseTo(3.3);
    expect(minus(2.5, 0.5)).toBeCloseTo(2);
  });

  it('subtracts zero correctly', () => {
    expect(minus(0, 5)).toBe(-5);
    expect(minus(5, 0)).toBe(5);
  });
});
