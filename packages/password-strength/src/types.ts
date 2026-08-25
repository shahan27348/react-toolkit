export type PasswordScore = 0 | 1 | 2 | 3 | 4;

export type PasswordCheckId =
  | 'minLength'
  | 'uppercase'
  | 'lowercase'
  | 'numbers'
  | 'symbols'
  | 'notCommon';

export interface PasswordCheck {
  id: PasswordCheckId;
  label: string;
  passed: boolean;
}

export interface EvaluatePasswordOptions {
  /** Minimum required length. Default: 8. */
  minLength?: number;
  /** Require at least one uppercase letter. Default: true. */
  uppercase?: boolean;
  /** Require at least one lowercase letter. Default: true. */
  lowercase?: boolean;
  /** Require at least one digit. Default: true. */
  numbers?: boolean;
  /** Require at least one non-alphanumeric symbol. Default: true. */
  symbols?: boolean;
  /** Extra common passwords to reject (merged with built-in list). */
  commonPasswords?: readonly string[];
  /** Disable common-password detection. Default: false. */
  skipCommonCheck?: boolean;
  /** Optional custom scoring function. Receives checks and password. */
  scoreFn?: (input: {
    password: string;
    checks: PasswordCheck[];
    passedCount: number;
    requiredCount: number;
  }) => PasswordScore;
}

export interface PasswordEvaluation {
  score: PasswordScore;
  label: string;
  checks: PasswordCheck[];
  passed: PasswordCheck[];
  failed: PasswordCheck[];
  isCommon: boolean;
}

export const SCORE_LABELS: Record<PasswordScore, string> = {
  0: 'Very weak',
  1: 'Weak',
  2: 'Fair',
  3: 'Good',
  4: 'Strong',
};
