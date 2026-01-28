export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function isValidRange(value: number, min: number, max: number): boolean {
  return value >= min && value <= max;
}

export function isValidpH(pH: number): boolean {
  return isValidRange(pH, 0, 14);
}

export function isValidTemperature(temp: number, unit: 'C' | 'F' = 'C'): boolean {
  if (unit === 'C') return isValidRange(temp, -273.15, 200);
  if (unit === 'F') return isValidRange(temp, -459.67, 392);
  return false;
}

export function isValidPercentage(value: number): boolean {
  return isValidRange(value, 0, 100);
}

export function isValidConcentration(value: number): boolean {
  return value >= 0;
}

export function validateRequired<T>(value: T | null | undefined, fieldName: string): string | null {
  if (value === null || value === undefined || value === '') {
    return `${fieldName} is required`;
  }
  return null;
}

export function validateNumericRange(
  value: number,
  min: number,
  max: number,
  fieldName: string
): string | null {
  if (value < min || value > max) {
    return `${fieldName} must be between ${min} and ${max}`;
  }
  return null;
}

export function validateEmail(email: string): string | null {
  if (!isValidEmail(email)) {
    return 'Invalid email format';
  }
  return null;
}
