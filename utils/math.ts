export function calculateMean(values: number[]): number {
  if (values.length === 0) return 0;
  return values.reduce((sum, val) => sum + val, 0) / values.length;
}

export function calculateStdDev(values: number[]): number {
  if (values.length === 0) return 0;
  const mean = calculateMean(values);
  const variance = values.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / values.length;
  return Math.sqrt(variance);
}

export function calculateCV(values: number[]): number {
  const mean = calculateMean(values);
  const stdDev = calculateStdDev(values);
  if (mean === 0) return 0;
  return (stdDev / mean) * 100;
}

export function calculateRSD(values: number[]): number {
  return calculateCV(values);
}

export function calculateR2(actual: number[], predicted: number[]): number {
  if (actual.length !== predicted.length || actual.length === 0) return 0;
  
  const meanActual = calculateMean(actual);
  const ssTotal = actual.reduce((sum, val) => sum + Math.pow(val - meanActual, 2), 0);
  const ssResidual = actual.reduce((sum, val, i) => sum + Math.pow(val - predicted[i], 2), 0);
  
  if (ssTotal === 0) return 0;
  return 1 - (ssResidual / ssTotal);
}

export function calculateRMSE(actual: number[], predicted: number[]): number {
  if (actual.length !== predicted.length || actual.length === 0) return 0;
  
  const mse = actual.reduce((sum, val, i) => sum + Math.pow(val - predicted[i], 2), 0) / actual.length;
  return Math.sqrt(mse);
}

export function calculateMAE(actual: number[], predicted: number[]): number {
  if (actual.length !== predicted.length || actual.length === 0) return 0;
  
  return actual.reduce((sum, val, i) => sum + Math.abs(val - predicted[i]), 0) / actual.length;
}

export function calculateMAPE(actual: number[], predicted: number[]): number {
  if (actual.length !== predicted.length || actual.length === 0) return 0;
  
  const validPairs = actual.filter((val, i) => val !== 0);
  if (validPairs.length === 0) return 0;
  
  const sumPercentageError = actual.reduce((sum, val, i) => {
    if (val === 0) return sum;
    return sum + Math.abs((val - predicted[i]) / val);
  }, 0);
  
  return (sumPercentageError / validPairs.length) * 100;
}

export function interpolate(x: number, x0: number, x1: number, y0: number, y1: number): number {
  if (x1 === x0) return y0;
  return y0 + ((x - x0) * (y1 - y0)) / (x1 - x0);
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function normalize(value: number, min: number, max: number): number {
  if (max === min) return 0;
  return (value - min) / (max - min);
}
