'use client';

import { PasswordStrength } from '@react-toolkitshahan348/password-strength';
import { useState, type ReactElement } from 'react';

import '@react-toolkitshahan348/password-strength/styles.css';

export default function PasswordStrengthDemoPage(): ReactElement {
  const [password, setPassword] = useState('');

  return (
    <>
      <h1>Password Strength</h1>
      <p className="lead">Controlled input wired to the strength meter.</p>
      <div className="pg-panel">
        <label htmlFor="password-demo">
          Password
          <input
            id="password-demo"
            className="pg-input"
            style={{ display: 'block', marginTop: '0.35rem' }}
            type="password"
            autoComplete="new-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Type a password"
          />
        </label>
        <PasswordStrength password={password} options={{ minLength: 8 }} />
      </div>
    </>
  );
}
