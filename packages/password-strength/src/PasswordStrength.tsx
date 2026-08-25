import type { CSSProperties, ReactElement } from 'react';
import { evaluatePassword } from './evaluatePassword';
import type { EvaluatePasswordOptions, PasswordEvaluation } from './types';

export interface PasswordStrengthProps {
  /** Password value to evaluate. */
  password: string;
  /** Evaluation options forwarded to `evaluatePassword`. */
  options?: EvaluatePasswordOptions;
  className?: string;
  style?: CSSProperties;
  /** Hide the textual strength label. */
  hideLabel?: boolean;
  /** Hide the checklist of rules. */
  hideFeedback?: boolean;
  /** Override rendered evaluation (e.g. from an external call). */
  evaluation?: PasswordEvaluation;
  /** Accessible name for the meter. Default: "Password strength". */
  'aria-label'?: string;
}

export function PasswordStrength({
  password,
  options,
  className,
  style,
  hideLabel = false,
  hideFeedback = false,
  evaluation: evaluationProp,
  'aria-label': ariaLabel = 'Password strength',
}: PasswordStrengthProps): ReactElement {
  const evaluation = evaluationProp ?? evaluatePassword(password, options);
  const { score, label, checks } = evaluation;
  const percent = (score / 4) * 100;

  return (
    <div
      className={['rt-password-strength', className].filter(Boolean).join(' ')}
      style={style}
      data-score={score}
    >
      <div className="rt-password-strength__header">
        {!hideLabel ? (
          <span className="rt-password-strength__label" data-score={score}>
            {label}
          </span>
        ) : null}
        <div
          role="meter"
          aria-label={ariaLabel}
          aria-valuemin={0}
          aria-valuemax={4}
          aria-valuenow={score}
          aria-valuetext={label}
          className="rt-password-strength__meter"
        >
          <div
            className="rt-password-strength__bar"
            style={{ width: `${String(percent)}%` }}
            data-score={score}
          />
        </div>
      </div>

      <div className="rt-password-strength__live" aria-live="polite" aria-atomic="true">
        {password ? `Password strength: ${label}` : ''}
      </div>

      {!hideFeedback ? (
        <ul className="rt-password-strength__feedback">
          {checks.map((check) => (
            <li
              key={check.id}
              className={
                check.passed
                  ? 'rt-password-strength__check rt-password-strength__check--passed'
                  : 'rt-password-strength__check rt-password-strength__check--failed'
              }
              data-passed={check.passed ? 'true' : 'false'}
            >
              <span aria-hidden="true" className="rt-password-strength__check-icon">
                {check.passed ? '✓' : '○'}
              </span>
              <span>{check.label}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
