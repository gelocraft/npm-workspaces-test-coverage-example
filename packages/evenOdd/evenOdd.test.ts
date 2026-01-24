import { isEven, isOdd } from './evenOdd';

describe('isEven function', () => {
  it('should return true for even numbers', () => {
    expect(isEven(2)).toBe(true);
    expect(isEven(0)).toBe(true);
    expect(isEven(-4)).toBe(true);
  });
});

describe('isOdd function', () => {
  it('should return false for even numbers', () => {
    expect(isOdd(2)).toBe(false);
    expect(isOdd(0)).toBe(false);
  });
});
