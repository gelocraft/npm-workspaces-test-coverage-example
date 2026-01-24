import sum from './sum'

describe('sum function', () => {
  it('adds two numbers', () => {
    expect(sum(2, 3)).toBe(5);
  });

  it('works with negative numbers', () => {
    expect(sum(-2, 3)).toBe(1);
  });
});
