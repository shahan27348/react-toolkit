import { isCommonPassword } from './commonPasswords';
import {
  SCORE_LABELS,
  type EvaluatePasswordOptions,
  type PasswordCheck,
  type PasswordEvaluation,
  type PasswordScore,
} from './types';

function defaultScore(passedCount: number, requiredCount: number, isCommon: boolean): PasswordScore {
  if (isCommon || requiredCount === 0) {
    return 0;
  }

  const ratio = passedCount / requiredCount;

  if (ratio < 0.25) {
    return 0;
  }
  if (ratio < 0.5) {
    return 1;
  }
  if (ratio < 0.75) {
    return 2;
  }
  if (ratio < 1) {
    return 3;
  }
  return 4;
}

/**
 * Evaluates password strength against configurable rules.
 * Returns a score from 0 (very weak) to 4 (strong), labels, and check results.
 */
export function evaluatePassword(
  password: string,
  options: EvaluatePasswordOptions = {},
): PasswordEvaluation {
  const {
    minLength = 8,
    uppercase = true,
    lowercase = true,
    numbers = true,
    symbols = true,
    commonPasswords = [],
    skipCommonCheck = false,
    scoreFn,
  } = options;

  const value = password ?? '';
  const checks: PasswordCheck[] = [];

  checks.push({
    id: 'minLength',
    label: `At least ${String(minLength)} characters`,
    passed: value.length >= minLength,
  });

  if (uppercase) {
    checks.push({
      id: 'uppercase',
      label: 'Contains an uppercase letter',
      passed: /[A-Z]/.test(value),
    });
  }

  if (lowercase) {
    checks.push({
      id: 'lowercase',
      label: 'Contains a lowercase letter',
      passed: /[a-z]/.test(value),
    });
  }

  if (numbers) {
    checks.push({
      id: 'numbers',
      label: 'Contains a number',
      passed: /\d/.test(value),
    });
  }

  if (symbols) {
    checks.push({
      id: 'symbols',
      label: 'Contains a symbol',
      passed: /[^A-Za-z0-9]/.test(value),
    });
  }

  const isCommon = !skipCommonCheck && value.length > 0 && isCommonPassword(value, commonPasswords);

  if (!skipCommonCheck) {
    checks.push({
      id: 'notCommon',
      label: 'Not a commonly used password',
      passed: value.length > 0 && !isCommon,
    });
  }

  const passed = checks.filter((check) => check.passed);
  const failed = checks.filter((check) => !check.passed);
  const passedCount = passed.length;
  const requiredCount = checks.length;

  const score: PasswordScore =
    value.length === 0
      ? 0
      : scoreFn
        ? scoreFn({ password: value, checks, passedCount, requiredCount })
        : defaultScore(passedCount, requiredCount, isCommon);

  return {
    score,
    label: SCORE_LABELS[score],
    checks,
    passed,
    failed,
    isCommon,
  };
}
