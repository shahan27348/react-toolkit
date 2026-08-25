import { useState } from 'react';
import { PasswordStrength, evaluatePassword } from '@react-toolkit/password-strength';

/**
 * Minimal PasswordStrength usage.
 * Scoring runs entirely in the browser — no network or API keys.
 */
export function PasswordStrengthExample() {
  const [password, setPassword] = useState('');

  return (
    <div style={{ maxWidth: 320, display: 'grid', gap: 8 }}>
      <label htmlFor="password">Password</label>
      <input
        id="password"
        type="password"
        autoComplete="new-password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <PasswordStrength password={password} />
      <pre style={{ fontSize: 12, margin: 0 }}>
        {JSON.stringify(evaluatePassword(password), null, 2)}
      </pre>
    </div>
  );
}
