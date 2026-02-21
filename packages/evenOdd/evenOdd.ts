export function isEven(n: number): boolean {
  if (n % 2 === 0) return true
  return false;
}

export function isOdd(n: number): boolean {
  if (n % 2 !== 0) return true
  return false
}

export function isNegative(n: number): boolean {
  if (n <= -1) {
    return true
  } else {
    return false
  }
}


export function isZero(n: number): boolean {
  if (n === 0) return true
  else {
    return false
  }
}
