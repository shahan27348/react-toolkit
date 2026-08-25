import { describe, it, expect } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';
import { evaluatePassword, PasswordStrength, isCommonPassword } from './index';

afterEach(() => {
  cleanup();
});

describe('evaluatePassword', () => {
  it('scores empty password as 0', () => {
    const result = evaluatePassword('');
    expect(result.score).toBe(0);
    expect(result.label).toBe('Very weak');
    expect(result.failed.length).toBeGreaterThan(0);
  });

  it('detects common passwords and scores them 0', () => {
    expect(isCommonPassword('password')).toBe(true);
    expect(isCommonPassword('123456')).toBe(true);
    expect(isCommonPassword('qwerty')).toBe(true);

    const result = evaluatePassword('password');
    expect(result.isCommon).toBe(true);
    expect(result.score).toBe(0);
    expect(result.checks.find((c) => c.id === 'notCommon')?.passed).toBe(false);
  });

  it('passes checks and scores a strong password highly', () => {
    const result = evaluatePassword('Str0ng!Pass');
    expect(result.isCommon).toBe(false);
    expect(result.failed).toEqual([]);
    expect(result.score).toBe(4);
    expect(result.label).toBe('Strong');
    expect(result.passed.map((c) => c.id)).toEqual(
      expect.arrayContaining(['minLength', 'uppercase', 'lowercase', 'numbers', 'symbols', 'notCommon']),
    );
  });

  it('respects minLength and disabled rules', () => {
    const result = evaluatePassword('abcdef', {
      minLength: 6,
      uppercase: false,
      numbers: false,
      symbols: false,
    });

    expect(result.checks.find((c) => c.id === 'minLength')?.passed).toBe(true);
    expect(result.checks.some((c) => c.id === 'uppercase')).toBe(false);
    expect(result.checks.some((c) => c.id === 'numbers')).toBe(false);
    expect(result.score).toBeGreaterThan(0);
  });

  it('supports a custom scoreFn', () => {
    const result = evaluatePassword('anything', {
      scoreFn: () => 3,
      skipCommonCheck: true,
    });
    expect(result.score).toBe(3);
    expect(result.label).toBe('Good');
  });
});

describe('PasswordStrength', () => {
  it('renders an accessible meter and feedback', () => {
    render(<PasswordStrength password="Str0ng!Pass" />);

    const meter = screen.getByRole('meter', { name: 'Password strength' });
    expect(meter).toHaveAttribute('aria-valuenow', '4');
    expect(screen.getByText('Strong')).toBeInTheDocument();
    expect(screen.getByText('Contains an uppercase letter')).toBeInTheDocument();
  });
});
